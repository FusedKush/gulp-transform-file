/**
 * Common private types and helper functions that are not
 * dependent on any other common first-party modules.
 * 
 * See {@link common/public-standalone} for common *public* types
 * and helper functions that are not dependent on any
 * other common first-party modules.
 * 
 * See {@link common/private-dependent} for common private types
 * and helper functions that **are** dependent on other
 * common first-party modules.
 * 
 * See {@link common/common-dependent} for common public *and*
 * private types that are dependent on other common first-party modules.
 * 
 * > [!WARNING]
 * > **This module is only intended to be used internally.**
 * > 
 * > Third-party code should **never** directly import
 * > this module or any of its exported members,
 * > and all public members should be imported
 * > through the Core API instead.
 * 
 * @module
 */
declare module "./private-standalone.js";


/* Main Exports */

/**
 * A helper type that returns a union
 * of `T` and a `Promise` that resolves to `T`.
 * 
 * This type is typically used to model callback
 * functions and handlers that may return a
 * value either synchronously or asynchronously.
 * 
 * @template T  The type being *promisified*.
 * 
 * @see         {@link promisify `promisify()`}
 * 
 * @category    Promises
 */
export type Promisable <T> = T | Promise<T>;

/**
 * A helper function that wraps `value` in a `promise`,
 * unless value is already a `promise`, in which case
 * it will be returned as-is.
 * 
 * @param value     The value being *promisified*.
 * 
 * @returns         The *promisified* value.
 * 
 * @see             {@link Promisable}
 * 
 * @category        Promises
 */
export function promisify <T> ( value: T ): T extends Promise<any> ? T : Promise<T>;
/**
 * A helper function that calls `fn` and wraps the result of the function
 * in a `promise`, unless the returned value is already a `promise`,
 * in which case it will be returned as-is.
 * 
 * @template ArgsT  The type of the `args` argument.
 * 
 * @param fn        The function being *promisified*.
 * @param args      The arguments to pass to `fn`.
 * 
 * @returns         The *promisified* function.
 * 
 * @see             {@link Promisable}
 * 
 * @category        Promises
 */
export function promisify <ArgsT extends any[], ReturnT> (
    fn: ( ...args: ArgsT ) => ReturnT,
    ...args: ArgsT
): ReturnT extends Promise<any> ? ReturnT : Promise<ReturnT>;
/**
 * A helper function that wraps `x` in a `promise`.
 * 
 * If `x` is a function, it will be called
 * with the specified `args` and its return value
 * will be wrapped in a `promise`. If the function
 * returns a `promise`, it will be returned as-is.
 * 
 * If `x` is a not a function, it will be wrapped
 * in a `promise` and returned, unless `x` is already
 * a `promise`, in which case, it will be returned as-is.
 * 
 * @template T
 *    The type of the `x` argument.
 * 
 * @template ArgsT
 *    If `x` is a function, the parameters of `x`.
 * 
 *    Otherwise, an empty array.
 * 
 * @template ReturnT
 *    The inferred return type of the function.
 * 
 * @param x
 *    The value or function being *promisified*.
 * 
 * @param args
 *    If `x` is a function, the arguments to pass to `x`.
 * 
 *    If `x` is not a function, this argument is ignored.
 * 
 * @returns
 *    The *promisified* value or function.
 * 
 * @see {@link Promisable}
 * 
 * @category Promises
 */
export function promisify <
    //#region
    T,
    ArgsT extends (
        T extends (( ...args: infer U ) => any)
            ? U
            : []
    ),
    ReturnT extends (
        T extends Promise<any>
            ? T
            : T extends (( ...args: any[] ) => any)
                ? ReturnType<T> extends Promise<any>
                    ? ReturnType<T>
                    : Promise<ReturnType<T>>
                : Promise<T>
    )
    //#endregion
> ( x: T, ...args: ArgsT ): ReturnT;
export function promisify ( x: any, ...args: any[] ): Promise<any> {

    if (x instanceof Promise)
        return x;
    else if (typeof x != 'function')
        return Promise.resolve(x);
    else
        return promisify(x(...args));

}