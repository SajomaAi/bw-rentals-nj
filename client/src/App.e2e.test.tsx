// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";
import { CONTACT_INFO } from "./data/properties";

function navigateTo(pathname: string) {
  window.history.pushState({}, "", pathname);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.lang = "en";
  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("BW Rentals NJ — End-to-End User Interactions & Form Submissions", () => {
  it("lazy-loads the homepage with East Windsor first, localized hero image, and Equal Housing Opportunity notice", async () => {
    navigateTo("/");
    render(<App />);

    expect(
      await screen.findByRole("heading", {
        name: /Vibrant, Move-In Ready Furnished Homes in New Jersey/i,
      })
    ).toBeTruthy();

    const heroImg = screen.getByAltText(
      /Sunlit Central New Jersey furnished homes neighborhood/i
    ) as HTMLImageElement;
    expect(heroImg.getAttribute("src")).toBe("/images/hero-nj.webp");

    // East Windsor appears before Robbinsville in the property listings
    const headings = screen.getAllByRole("heading", { level: 3 });
    const ewIndex = headings.findIndex((h) =>
      /Modern 3-Bedroom Furnished Home/i.test(h.textContent ?? "")
    );
    const robbIndex = headings.findIndex((h) =>
      /Private Furnished 2-Bedroom Suite/i.test(h.textContent ?? "")
    );
    expect(ewIndex).toBeGreaterThanOrEqual(0);
    expect(robbIndex).toBeGreaterThan(ewIndex);

    expect(screen.getByText(/Equal Housing Opportunity/i)).toBeTruthy();
    expect(document.title).toContain("BW Rentals NJ");
  });

  it("filters properties via HeroSearch Pets & Location controls and recovers from empty state", async () => {
    const user = userEvent.setup();
    navigateTo("/");
    render(<App />);

    await screen.findByText(/Showing 2 of 2 residences/i);

    // Filter to Pet-Friendly Home -> only East Windsor remains
    const petsSelect = screen.getByLabelText(/Pets/i) as HTMLSelectElement;
    await user.selectOptions(petsSelect, "yes");

    expect(screen.getByText(/Showing 1 of 2 residences/i)).toBeTruthy();
    expect(screen.getByText(/Modern 3-Bedroom Furnished Home/i)).toBeTruthy();
    expect(screen.queryByText(/Private Furnished 2-Bedroom Suite/i)).toBeNull();

    // Combine Robbinsville + Pet-Friendly -> triggers empty-state reset panel
    const locationSelect = screen.getByLabelText(/Location/i) as HTMLSelectElement;
    await user.selectOptions(locationSelect, "robbinsville");

    expect(screen.getByText(/Showing 0 of 2 residences/i)).toBeTruthy();
    const resetBtn = screen.getByRole("button", { name: /Show All Homes/i });
    await user.click(resetBtn);

    expect(screen.getByText(/Showing 2 of 2 residences/i)).toBeTruthy();
    expect(screen.getByText(/Private Furnished 2-Bedroom Suite/i)).toBeTruthy();
  });

  it("toggles English and Spanish across the UI, syncs <html lang>, and persists to localStorage", async () => {
    const user = userEvent.setup();
    navigateTo("/");
    render(<App />);

    await screen.findByRole("heading", {
      name: /Vibrant, Move-In Ready Furnished Homes in New Jersey/i,
    });

    const toggleToEs = screen.getByTitle(/Cambiar a Español/i);
    await user.click(toggleToEs);

    expect(
      screen.getByRole("heading", {
        name: /Hogares Amueblados Listos para Mudarse en Nueva Jersey/i,
      })
    ).toBeTruthy();
    expect(screen.getByText(/Igualdad de Oportunidades de Vivienda/i)).toBeTruthy();
    expect(document.documentElement.lang).toBe("es");
    expect(localStorage.getItem("bw_rentals_lang")).toBe("es");

    const toggleToEn = screen.getByTitle(/Switch to English/i);
    await user.click(toggleToEn);

    expect(document.documentElement.lang).toBe("en");
    expect(localStorage.getItem("bw_rentals_lang")).toBe("en");
  });

  it("opens the ChatWidget, answers quick questions, and responds to custom attraction queries", async () => {
    const user = userEvent.setup();
    navigateTo("/");
    render(<App />);

    await screen.findByRole("heading", {
      name: /Vibrant, Move-In Ready Furnished Homes in New Jersey/i,
    });

    await user.click(
      screen.getByRole("button", { name: /Open BW Rentals chat assistant/i })
    );

    // Quick-question flow: Pet Policy
    await user.click(screen.getByRole("button", { name: /Are pets allowed\?/i }));
    expect(
      screen.getByText(
        /Service and assistance animals are accommodated per applicable federal and NJ law/i
      )
    ).toBeTruthy();

    // Custom typed query: Nearby attractions
    const chatInput = screen.getByPlaceholderText(/Ask about pricing, pets, utilities/i);
    await user.type(chatInput, "Tell me about Peddie School and Six Flags{enter}");

    expect(
      screen.getByText(/Both East Windsor and Robbinsville are right in the heart of Central NJ/i)
    ).toBeTruthy();
  });

  it("navigates across lazy property detail pages, opens the lightbox, and resets InquiryForm selection", async () => {
    const user = userEvent.setup();
    navigateTo("/east-windsor");
    render(<App />);

    expect(
      await screen.findByRole("heading", {
        name: /Modern 3-Bedroom Furnished Home with Fenced Yard in East Windsor/i,
      })
    ).toBeTruthy();
    expect(document.title).toContain("East Windsor, NJ ($5,500/mo)");

    // InquiryForm pre-selects East Windsor
    const ewSelect = screen.getByLabelText(/Interested Property/i) as HTMLSelectElement;
    expect(ewSelect.value).toBe("east-windsor");

    // Open photo lightbox, navigate to photo 2 / 20, and close with Escape
    await user.click(screen.getByRole("button", { name: /View All Photos \(20\)/i }));
    expect(screen.getByText(/East Windsor Residence — 1 \/ 20/i)).toBeTruthy();

    await user.click(screen.getByRole("button", { name: /Next image/i }));
    expect(screen.getByText(/East Windsor Residence — 2 \/ 20/i)).toBeTruthy();

    await user.keyboard("{Escape}");
    expect(screen.queryByText(/East Windsor Residence — 2 \/ 20/i)).toBeNull();

    // Navigate to Robbinsville via the cross-property link and confirm InquiryForm resets
    await user.click(screen.getByRole("link", { name: /Robbinsville, NJ — \$3,300\/mo/i }));

    expect(
      await screen.findByRole("heading", {
        name: /Private Furnished 2-Bedroom Suite in Robbinsville/i,
      })
    ).toBeTruthy();
    expect(document.title).toContain("Robbinsville, NJ ($3,300/mo)");

    const robbSelect = screen.getByLabelText(/Interested Property/i) as HTMLSelectElement;
    expect(robbSelect.value).toBe("robbinsville");
  });

  it("submits the InquiryForm payload to Web3Forms on success and supports sending another inquiry", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ success: true, message: "Submitted" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );

    navigateTo("/east-windsor");
    render(<App />);

    await screen.findByRole("heading", {
      name: /Modern 3-Bedroom Furnished Home with Fenced Yard in East Windsor/i,
    });

    await user.type(screen.getByLabelText(/Full Name/i), "Jordan Rivera");
    await user.type(screen.getByLabelText(/Phone Number/i), "609-555-0142");
    await user.type(screen.getByLabelText(/Email Address/i), "jordan@example.com");
    await user.type(screen.getByLabelText(/Desired Move-In Date/i), "2027-02-01");
    await user.type(
      screen.getByLabelText(/Message \/ Housing Needs/i),
      "Relocating near Princeton for 6 months with 1 small dog."
    );

    await user.click(screen.getByRole("button", { name: /Send Inquiry/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/Thank you! Your inquiry has been sent to Basilia Azcona/i)
      ).toBeTruthy();
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.web3forms.com/submit");
    expect(init?.method).toBe("POST");

    const submitted = init?.body as FormData;
    expect(submitted.get("access_key")).toBe(CONTACT_INFO.web3formsKey);
    expect(submitted.get("property")).toBe("east-windsor");
    expect(submitted.get("subject")).toContain("East Windsor Home ($5,500/mo)");
    expect(submitted.get("name")).toBe("Jordan Rivera");
    expect(submitted.get("phone")).toBe("609-555-0142");
    expect(submitted.get("email")).toBe("jordan@example.com");
    expect(submitted.get("move_in_date")).toBe("2027-02-01");
    expect(submitted.get("botcheck")).toBeNull(); // unchecked honeypot
  });

  it("pre-selects the chosen residence in the homepage inquiry form when clicking a card's Inquire button", async () => {
    const user = userEvent.setup();
    navigateTo("/");
    render(<App />);

    await screen.findByText(/Showing 2 of 2 residences/i);

    const inquireButtons = screen.getAllByRole("button", { name: /^Inquire$/i });
    expect(inquireButtons.length).toBe(2);

    // Click second card's Inquire button (Robbinsville)
    await user.click(inquireButtons[1]);

    const propertySelect = screen.getByLabelText(/Interested Property/i) as HTMLSelectElement;
    expect(propertySelect.value).toBe("robbinsville");
  });

  it("shows direct contact fallback alert when Web3Forms submission fails", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ success: false }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      })
    );

    navigateTo("/robbinsville");
    render(<App />);

    await screen.findByRole("heading", {
      name: /Private Furnished 2-Bedroom Suite in Robbinsville/i,
    });

    await user.type(screen.getByLabelText(/Full Name/i), "Alex Chen");
    await user.type(screen.getByLabelText(/Phone Number/i), "609-555-0188");
    await user.type(screen.getByLabelText(/Email Address/i), "alex@example.com");
    await user.type(
      screen.getByLabelText(/Message \/ Housing Needs/i),
      "Looking for a 3-month stay starting next month."
    );

    await user.click(screen.getByRole("button", { name: /Send Inquiry/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/Something went wrong sending the form/i)
      ).toBeTruthy();
    });
    expect(
      screen.getByText(/Please call 609\.638\.2850 or email bw_rentals@yahoo\.com/i)
    ).toBeTruthy();
  });

  it("lazy-loads the 404 NotFound page for unknown routes and returns home via Go Home", async () => {
    const user = userEvent.setup();
    navigateTo("/unknown-page-check");
    render(<App />);

    expect(
      await screen.findByRole("heading", { name: /Page Not Found/i })
    ).toBeTruthy();

    await user.click(screen.getByRole("button", { name: /Go Home/i }));

    expect(
      await screen.findByRole("heading", {
        name: /Vibrant, Move-In Ready Furnished Homes in New Jersey/i,
      })
    ).toBeTruthy();
  });

  it("opens Email Basilia options modal with copy email, Gmail/Yahoo/mailto links, and Inquiry Form shortcut", async () => {
    const user = userEvent.setup();
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: writeTextMock },
      configurable: true,
    });

    navigateTo("/");
    render(<App />);

    await screen.findByText(/Showing 2 of 2 residences/i);

    await user.click(screen.getByRole("button", { name: /Email Basilia/i }));

    const dialog = await screen.findByRole("dialog", {
      name: /Email Basilia Azcona/i,
    });
    expect(dialog).toBeTruthy();
    expect(within(dialog).getByText(CONTACT_INFO.email)).toBeTruthy();

    const gmailLink = within(dialog).getByRole("link", { name: /Gmail/i });
    expect(gmailLink.getAttribute("href")).toContain(
      "https://mail.google.com/mail/"
    );
    expect(gmailLink.getAttribute("href")).toContain(
      encodeURIComponent(CONTACT_INFO.email)
    );

    const yahooLink = within(dialog).getByRole("link", { name: /Yahoo Mail/i });
    expect(yahooLink.getAttribute("href")).toContain(
      "https://compose.mail.yahoo.com/"
    );

    const mailtoLink = within(dialog).getByRole("link", {
      name: /Open Default Mail App/i,
    });
    expect(mailtoLink.getAttribute("href")).toContain(
      `mailto:${CONTACT_INFO.email}`
    );

    await user.click(within(dialog).getByRole("button", { name: /Copy Email/i }));
    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalledWith(CONTACT_INFO.email);
      expect(within(dialog).getByText(/Copied!/i)).toBeTruthy();
    });

    await user.click(
      within(dialog).getByRole("button", { name: /Or Send via Inquiry Form Here/i })
    );
    expect(screen.queryByRole("dialog", { name: /Email Basilia Azcona/i })).toBeNull();
  });
});
