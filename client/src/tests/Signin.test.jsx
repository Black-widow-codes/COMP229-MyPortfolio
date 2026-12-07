import { describe, it, expect, vi, afterEach } from "vitest";
import {
  render,
  screen,
  fireEvent,
  cleanup
} from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter } from "react-router-dom";
import Signin from "../Signin";

function renderSignin() {
  return render(
    <MemoryRouter>
      <Signin />
    </MemoryRouter>
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  sessionStorage.clear();
});

describe("Portfolio Signin Component", () => {
  it("renders the sign-in form correctly", () => {
    renderSignin();

    expect(
      screen.getByRole("heading", { name: "Sign in" })
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText("Email address")
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText("Password")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Sign in" })
    ).toBeInTheDocument();
  });

  it("allows users to enter their credentials", () => {
    renderSignin();

    const email = screen.getByLabelText("Email address");
    const password = screen.getByLabelText("Password");

    fireEvent.change(email, {
      target: { value: "test@example.com" }
    });

    fireEvent.change(password, {
      target: { value: "TestPassword123!" }
    });

    expect(email).toHaveValue("test@example.com");
    expect(password).toHaveValue("TestPassword123!");
  });

  it("displays an error when authentication fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({
          error: "Invalid credentials"
        })
      })
    );

    renderSignin();

    fireEvent.change(
      screen.getByLabelText("Email address"),
      {
        target: { value: "test@example.com" }
      }
    );

    fireEvent.change(
      screen.getByLabelText("Password"),
      {
        target: { value: "WrongPassword" }
      }
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Sign in" })
    );

    expect(
      await screen.findByRole("alert")
    ).toHaveTextContent("Invalid credentials");
  });
});