import { InvalidEnvVariableTypeError, NoRequiredEnvVariableError } from "./errors.js";
import { type z, treeifyError, type ZodType } from "zod";
/**  A mapping of environment variable names to Zod schemas. */
type ZodTypeAtEnvName = { [EnvName: string]: ZodType };
/** Config is a record of key -> Zod schema wrapper */
type ValidateEnvironmentConfig<C extends ZodTypeAtEnvName> = {
    [K in keyof C]: C[K];
};
/**
 * Validate environment variables using a record of Zod schemas.
 * Returns a typed object with parsed values.
 *
 * Example usage:
 * ```ts
 * import { validateEnvironment, builtInSchemas as v } from "safest-env";
 * const ensuredEnv = validateEnvironment({
 *     NODE_ENV: v.enum(["development", "test", "production"] as const),
 *     PORT: v.integer(),
 *     DEBUG: v.stringbool().optional(),
 * });
 * ```
 */
export function validateEnvironment<C extends ZodTypeAtEnvName>(config: ValidateEnvironmentConfig<C>): { [K in keyof C]: z.infer<C[K]> } {
    const values = {} as { [K in keyof C]: z.infer<C[K]> };
    for (const rawKey in config) {
        const envVarName = rawKey as keyof C;
        const schema = config[envVarName];
        const isOptional = schema.safeParse(undefined).success;

        const notExists = !Object.hasOwn(process.env, rawKey) || process.env[rawKey] === "";
        if (notExists && !isOptional) {
            throw new NoRequiredEnvVariableError(rawKey);
        }
        const rawValue = process.env[String(envVarName)];
        const result = schema.safeParse(rawValue);
        if (!result.success) {
            throw new InvalidEnvVariableTypeError(envVarName, rawValue ?? undefined, treeifyError(result.error).errors);
        }
        values[envVarName] = result.data as z.infer<C[typeof envVarName]>;
    }
    return values;
}

export { builtInSchemas } from "./validators.js";
