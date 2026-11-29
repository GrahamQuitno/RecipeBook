import "server-only";
import { auth0 } from "./server";

export async function isOwner() {
  const session = await auth0.getSession();

  return session?.user?.sub === process.env.OWNER_AUTH0_SUBJECT;
}
