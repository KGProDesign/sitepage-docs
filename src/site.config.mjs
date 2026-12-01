// The only self-serve switch (D17, charter C11). true only when `sites create` is in eval/commands.json (generated
// from the CLI) and the sign-up page answers 200. It decides which route leads on Start here and the new-site line
// in llms.txt.
export const selfServe = false;
