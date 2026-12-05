import {
  render,
  screen,
  waitForElementToBeRemoved,
} from "@testing-library/react";
import { UserDirectory } from "../components/users-directory";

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

  return {
    getEmptyStateMessage,
    getLoadingLabel,
    getUsersContainer,
    getUserItems,
    waitRemoveLoadingLabel,
  };
}
