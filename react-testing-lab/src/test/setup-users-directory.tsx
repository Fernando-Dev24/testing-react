import {
  render,
  screen,
  // waitForElementToBeRemoved,
} from "@testing-library/react";
import { UserDirectory } from "../components/users-directory";

// const ENDPOINT = "https://jsonplaceholder.typicode.com/users/";

export function setupUsersDirectory() {
  render(<UserDirectory />);

  // Functions
  function getLoadingLabel() {
    return screen.findByLabelText("loading");
  }

  /* async function waitRemoveLoadingLabel() {
    return await waitForElementToBeRemoved(() => {
      return screen.queryByText("Cargando...");
    });
  }

  async function getUsersLabels() {
    return await screen.findAllByRole("article", { name: "users" });
  } */

  return {
    getLoadingLabel,
  };
}
