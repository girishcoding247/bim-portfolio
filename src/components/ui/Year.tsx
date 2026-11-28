/** Copyright year — cached at build time (refreshes on each deploy). */
export async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
