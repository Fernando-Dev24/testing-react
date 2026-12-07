import {
  render,
  screen,
  waitForElementToBeRemoved,
} from "@testing-library/react";
import { UserDirectory } from "../components/users-directory";
import { http, HttpResponse } from "msw";

const ENDPOINT = "https://jsonplaceholder.typicode.com/users";

export const apiHandlers = {
  errorWithStatus: () => {
    return http.get(ENDPOINT, () => {
      return HttpResponse.json([], { status: 500 });
    });
  },
  networkError: () => {
    return http.get(ENDPOINT, () => {
      return HttpResponse.error();
    });
  },
};

export function setupUsersDirectory() {
  render(<UserDirectory />);

  // Functions
  function getLoadingLabel() {
    return screen.findByLabelText("loading");
  }

  async function waitRemoveLoadingLabel() {
    await waitForElementToBeRemoved(() => screen.queryByLabelText("loading"));
  }

  async function getUsersContainer() {
    return screen.queryByRole("article", { name: "users container" });
  }

  async function getUserItems() {
    return screen.findAllByRole("region", { name: "user item" });
  }

  async function getEmptyStateMessage() {
    return screen.findByText("No hay usuarios");
  }

  async function getErrorMessage() {
    return screen.findByRole("alert", { name: "error" });
  }

  return {
    getErrorMessage,
    getEmptyStateMessage,
    getLoadingLabel,
    getUsersContainer,
    getUserItems,
    waitRemoveLoadingLabel,
  };
}
