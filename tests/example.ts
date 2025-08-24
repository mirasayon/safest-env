process.env = {
    NODE_ENV: "test",
    PORT: "5000",
    DEBUG: "true",
};
import { validateEnvironment, builtInSchemas as v } from "../dist/index.js";
const env = validateEnvironment({
    NODE_ENV: v.enum(["development", "test", "production"] as const),
    PORT: v.integer(),
    DEBUG: v.stringbool().optional(),
});
console.log(env);
