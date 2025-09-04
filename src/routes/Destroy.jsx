import { redirect } from "react-router-dom";
import { deleteContact } from "../contacts";

export async function action({ params }) {
  throw new Error("Deliberate error from Destroy action");
  await deleteContact(params.contactId);
  return redirect("/");
}
