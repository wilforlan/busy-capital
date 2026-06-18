import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { FounderApplicationForm } from "@/components/founder-application-form";
import { NewsletterForm } from "@/components/newsletter-form";

describe("Founder application form", () => {
  it("shows validation errors when submitted empty", async () => {
    const user = userEvent.setup();
    render(<FounderApplicationForm />);

    await user.click(
      screen.getByRole("button", { name: /submit application/i })
    );

    expect(await screen.findByText(/full name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/enter a valid email address/i)).toBeInTheDocument();
  });

  it("shows success message after valid submission", async () => {
    const user = userEvent.setup();
    render(<FounderApplicationForm />);

    await user.type(screen.getByLabelText(/full name/i), "Ada Lovelace");
    await user.type(screen.getByLabelText(/^email$/i), "ada@example.com");
    await user.type(screen.getByLabelText(/company name/i), "Analytical Engines");
    await user.selectOptions(screen.getByLabelText(/region/i), "west-africa");
    await user.selectOptions(screen.getByLabelText(/sector/i), "healthcare");
    await user.type(
      screen.getByLabelText(/what are you building/i),
      "We are building a platform to connect rural clinics with diagnostic labs across West Africa."
    );

    await user.click(
      screen.getByRole("button", { name: /submit application/i })
    );

    expect(
      await screen.findByText(/application received/i)
    ).toBeInTheDocument();
  });
});

describe("Newsletter form", () => {
  it("shows validation error for invalid email", async () => {
    const user = userEvent.setup();
    render(<NewsletterForm />);

    await user.type(screen.getByLabelText(/^email$/i), "bad-email");
    await user.click(screen.getByRole("button", { name: /subscribe/i }));

    expect(
      await screen.findByText(/enter a valid email address/i)
    ).toBeInTheDocument();
  });

  it("shows success message after valid signup", async () => {
    const user = userEvent.setup();
    render(<NewsletterForm />);

    await user.type(screen.getByLabelText(/^email$/i), "founder@example.com");
    await user.click(screen.getByLabelText(/founder/i));
    await user.click(screen.getByRole("button", { name: /subscribe/i }));

    expect(
      await screen.findByText(/you're on the list/i)
    ).toBeInTheDocument();
  });
});

describe("Home page", () => {
  it("renders core marketing sections", async () => {
    const Home = (await import("@/app/page")).default;
    render(<Home />);

    expect(
      screen.getByRole("heading", { name: /backing dropouts building amazing companies/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /operator-led capital for a new generation of builders/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /conviction-driven capital/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /investment focus/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /apply to fund i/i })).toBeInTheDocument();
  });
});
