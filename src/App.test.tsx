import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import App from "./App";

/* Mocking ScrollToTop because window.scrollTo is not implemented in JSDOM */
vi.stubGlobal("scrollTo", vi.fn());

describe("App Component - Basic Navigation Test", () => {
  
  it("should render the Intro view by default", () => {
    render(<App />);
    
    /* Check if the landing logo is present */
    const logo = screen.getByAltText(/Rick and Morty/i);
    expect(logo).toBeInTheDocument();
    
    /* Check if the navigation buttons in intro are present */
    expect(screen.getByAltText(/Characters/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Locations/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Episodes/i)).toBeInTheDocument();
  });

  it("should hide Intro and show Navbar when a category is selected", () => {
    render(<App />);
    
    /* Click on Characters button to enter Explorer View */
    const charButton = screen.getByAltText(/Characters/i);
    fireEvent.click(charButton);
    
    /* The main landing logo should no longer be in the document */
    const landingLogo = screen.queryByAltText(/Rick and Morty/i);
    expect(landingLogo).not.toBeInTheDocument();
    
    /* The Navbar logo should now be visible */
    const navbarLogo = screen.getByAltText(/logo/i);
    expect(navbarLogo).toBeInTheDocument();
  });

  it("should return to Intro when clicking the Navbar logo", () => {
    render(<App />);
    
    /* Go to Explorer View first */
    fireEvent.click(screen.getByAltText(/Characters/i));
    
    /* Click the Navbar logo to go back */
    const navbarLogo = screen.getByAltText(/logo/i);
    fireEvent.click(navbarLogo);
    
    /* Landing logo should be back */
    expect(screen.getByAltText(/Rick and Morty/i)).toBeInTheDocument();
  });

});