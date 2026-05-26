
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model OKRObjetivo
 * 
 */
export type OKRObjetivo = $Result.DefaultSelection<Prisma.$OKRObjetivoPayload>
/**
 * Model OKRKeyResult
 * 
 */
export type OKRKeyResult = $Result.DefaultSelection<Prisma.$OKRKeyResultPayload>
/**
 * Model OKRCheckin
 * 
 */
export type OKRCheckin = $Result.DefaultSelection<Prisma.$OKRCheckinPayload>
/**
 * Model Curso
 * 
 */
export type Curso = $Result.DefaultSelection<Prisma.$CursoPayload>
/**
 * Model Flujo
 * 
 */
export type Flujo = $Result.DefaultSelection<Prisma.$FlujoPayload>
/**
 * Model FlujoPaso
 * 
 */
export type FlujoPaso = $Result.DefaultSelection<Prisma.$FlujoPasoPayload>
/**
 * Model FlujoInstancia
 * 
 */
export type FlujoInstancia = $Result.DefaultSelection<Prisma.$FlujoInstanciaPayload>
/**
 * Model FlujoInstanciaPaso
 * 
 */
export type FlujoInstanciaPaso = $Result.DefaultSelection<Prisma.$FlujoInstanciaPasoPayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more OKRObjetivos
 * const oKRObjetivos = await prisma.oKRObjetivo.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more OKRObjetivos
   * const oKRObjetivos = await prisma.oKRObjetivo.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.oKRObjetivo`: Exposes CRUD operations for the **OKRObjetivo** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OKRObjetivos
    * const oKRObjetivos = await prisma.oKRObjetivo.findMany()
    * ```
    */
  get oKRObjetivo(): Prisma.OKRObjetivoDelegate<ExtArgs>;

  /**
   * `prisma.oKRKeyResult`: Exposes CRUD operations for the **OKRKeyResult** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OKRKeyResults
    * const oKRKeyResults = await prisma.oKRKeyResult.findMany()
    * ```
    */
  get oKRKeyResult(): Prisma.OKRKeyResultDelegate<ExtArgs>;

  /**
   * `prisma.oKRCheckin`: Exposes CRUD operations for the **OKRCheckin** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OKRCheckins
    * const oKRCheckins = await prisma.oKRCheckin.findMany()
    * ```
    */
  get oKRCheckin(): Prisma.OKRCheckinDelegate<ExtArgs>;

  /**
   * `prisma.curso`: Exposes CRUD operations for the **Curso** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Cursos
    * const cursos = await prisma.curso.findMany()
    * ```
    */
  get curso(): Prisma.CursoDelegate<ExtArgs>;

  /**
   * `prisma.flujo`: Exposes CRUD operations for the **Flujo** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Flujos
    * const flujos = await prisma.flujo.findMany()
    * ```
    */
  get flujo(): Prisma.FlujoDelegate<ExtArgs>;

  /**
   * `prisma.flujoPaso`: Exposes CRUD operations for the **FlujoPaso** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FlujoPasos
    * const flujoPasos = await prisma.flujoPaso.findMany()
    * ```
    */
  get flujoPaso(): Prisma.FlujoPasoDelegate<ExtArgs>;

  /**
   * `prisma.flujoInstancia`: Exposes CRUD operations for the **FlujoInstancia** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FlujoInstancias
    * const flujoInstancias = await prisma.flujoInstancia.findMany()
    * ```
    */
  get flujoInstancia(): Prisma.FlujoInstanciaDelegate<ExtArgs>;

  /**
   * `prisma.flujoInstanciaPaso`: Exposes CRUD operations for the **FlujoInstanciaPaso** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FlujoInstanciaPasos
    * const flujoInstanciaPasos = await prisma.flujoInstanciaPaso.findMany()
    * ```
    */
  get flujoInstanciaPaso(): Prisma.FlujoInstanciaPasoDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    OKRObjetivo: 'OKRObjetivo',
    OKRKeyResult: 'OKRKeyResult',
    OKRCheckin: 'OKRCheckin',
    Curso: 'Curso',
    Flujo: 'Flujo',
    FlujoPaso: 'FlujoPaso',
    FlujoInstancia: 'FlujoInstancia',
    FlujoInstanciaPaso: 'FlujoInstanciaPaso'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "oKRObjetivo" | "oKRKeyResult" | "oKRCheckin" | "curso" | "flujo" | "flujoPaso" | "flujoInstancia" | "flujoInstanciaPaso"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      OKRObjetivo: {
        payload: Prisma.$OKRObjetivoPayload<ExtArgs>
        fields: Prisma.OKRObjetivoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OKRObjetivoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRObjetivoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OKRObjetivoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRObjetivoPayload>
          }
          findFirst: {
            args: Prisma.OKRObjetivoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRObjetivoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OKRObjetivoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRObjetivoPayload>
          }
          findMany: {
            args: Prisma.OKRObjetivoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRObjetivoPayload>[]
          }
          create: {
            args: Prisma.OKRObjetivoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRObjetivoPayload>
          }
          createMany: {
            args: Prisma.OKRObjetivoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OKRObjetivoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRObjetivoPayload>[]
          }
          delete: {
            args: Prisma.OKRObjetivoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRObjetivoPayload>
          }
          update: {
            args: Prisma.OKRObjetivoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRObjetivoPayload>
          }
          deleteMany: {
            args: Prisma.OKRObjetivoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OKRObjetivoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.OKRObjetivoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRObjetivoPayload>
          }
          aggregate: {
            args: Prisma.OKRObjetivoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOKRObjetivo>
          }
          groupBy: {
            args: Prisma.OKRObjetivoGroupByArgs<ExtArgs>
            result: $Utils.Optional<OKRObjetivoGroupByOutputType>[]
          }
          count: {
            args: Prisma.OKRObjetivoCountArgs<ExtArgs>
            result: $Utils.Optional<OKRObjetivoCountAggregateOutputType> | number
          }
        }
      }
      OKRKeyResult: {
        payload: Prisma.$OKRKeyResultPayload<ExtArgs>
        fields: Prisma.OKRKeyResultFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OKRKeyResultFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRKeyResultPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OKRKeyResultFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRKeyResultPayload>
          }
          findFirst: {
            args: Prisma.OKRKeyResultFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRKeyResultPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OKRKeyResultFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRKeyResultPayload>
          }
          findMany: {
            args: Prisma.OKRKeyResultFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRKeyResultPayload>[]
          }
          create: {
            args: Prisma.OKRKeyResultCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRKeyResultPayload>
          }
          createMany: {
            args: Prisma.OKRKeyResultCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OKRKeyResultCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRKeyResultPayload>[]
          }
          delete: {
            args: Prisma.OKRKeyResultDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRKeyResultPayload>
          }
          update: {
            args: Prisma.OKRKeyResultUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRKeyResultPayload>
          }
          deleteMany: {
            args: Prisma.OKRKeyResultDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OKRKeyResultUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.OKRKeyResultUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRKeyResultPayload>
          }
          aggregate: {
            args: Prisma.OKRKeyResultAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOKRKeyResult>
          }
          groupBy: {
            args: Prisma.OKRKeyResultGroupByArgs<ExtArgs>
            result: $Utils.Optional<OKRKeyResultGroupByOutputType>[]
          }
          count: {
            args: Prisma.OKRKeyResultCountArgs<ExtArgs>
            result: $Utils.Optional<OKRKeyResultCountAggregateOutputType> | number
          }
        }
      }
      OKRCheckin: {
        payload: Prisma.$OKRCheckinPayload<ExtArgs>
        fields: Prisma.OKRCheckinFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OKRCheckinFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRCheckinPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OKRCheckinFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRCheckinPayload>
          }
          findFirst: {
            args: Prisma.OKRCheckinFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRCheckinPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OKRCheckinFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRCheckinPayload>
          }
          findMany: {
            args: Prisma.OKRCheckinFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRCheckinPayload>[]
          }
          create: {
            args: Prisma.OKRCheckinCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRCheckinPayload>
          }
          createMany: {
            args: Prisma.OKRCheckinCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OKRCheckinCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRCheckinPayload>[]
          }
          delete: {
            args: Prisma.OKRCheckinDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRCheckinPayload>
          }
          update: {
            args: Prisma.OKRCheckinUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRCheckinPayload>
          }
          deleteMany: {
            args: Prisma.OKRCheckinDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OKRCheckinUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.OKRCheckinUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OKRCheckinPayload>
          }
          aggregate: {
            args: Prisma.OKRCheckinAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOKRCheckin>
          }
          groupBy: {
            args: Prisma.OKRCheckinGroupByArgs<ExtArgs>
            result: $Utils.Optional<OKRCheckinGroupByOutputType>[]
          }
          count: {
            args: Prisma.OKRCheckinCountArgs<ExtArgs>
            result: $Utils.Optional<OKRCheckinCountAggregateOutputType> | number
          }
        }
      }
      Curso: {
        payload: Prisma.$CursoPayload<ExtArgs>
        fields: Prisma.CursoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CursoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CursoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload>
          }
          findFirst: {
            args: Prisma.CursoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CursoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload>
          }
          findMany: {
            args: Prisma.CursoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload>[]
          }
          create: {
            args: Prisma.CursoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload>
          }
          createMany: {
            args: Prisma.CursoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CursoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload>[]
          }
          delete: {
            args: Prisma.CursoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload>
          }
          update: {
            args: Prisma.CursoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload>
          }
          deleteMany: {
            args: Prisma.CursoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CursoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CursoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CursoPayload>
          }
          aggregate: {
            args: Prisma.CursoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCurso>
          }
          groupBy: {
            args: Prisma.CursoGroupByArgs<ExtArgs>
            result: $Utils.Optional<CursoGroupByOutputType>[]
          }
          count: {
            args: Prisma.CursoCountArgs<ExtArgs>
            result: $Utils.Optional<CursoCountAggregateOutputType> | number
          }
        }
      }
      Flujo: {
        payload: Prisma.$FlujoPayload<ExtArgs>
        fields: Prisma.FlujoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FlujoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FlujoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPayload>
          }
          findFirst: {
            args: Prisma.FlujoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FlujoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPayload>
          }
          findMany: {
            args: Prisma.FlujoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPayload>[]
          }
          create: {
            args: Prisma.FlujoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPayload>
          }
          createMany: {
            args: Prisma.FlujoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FlujoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPayload>[]
          }
          delete: {
            args: Prisma.FlujoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPayload>
          }
          update: {
            args: Prisma.FlujoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPayload>
          }
          deleteMany: {
            args: Prisma.FlujoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FlujoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.FlujoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPayload>
          }
          aggregate: {
            args: Prisma.FlujoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFlujo>
          }
          groupBy: {
            args: Prisma.FlujoGroupByArgs<ExtArgs>
            result: $Utils.Optional<FlujoGroupByOutputType>[]
          }
          count: {
            args: Prisma.FlujoCountArgs<ExtArgs>
            result: $Utils.Optional<FlujoCountAggregateOutputType> | number
          }
        }
      }
      FlujoPaso: {
        payload: Prisma.$FlujoPasoPayload<ExtArgs>
        fields: Prisma.FlujoPasoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FlujoPasoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPasoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FlujoPasoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPasoPayload>
          }
          findFirst: {
            args: Prisma.FlujoPasoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPasoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FlujoPasoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPasoPayload>
          }
          findMany: {
            args: Prisma.FlujoPasoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPasoPayload>[]
          }
          create: {
            args: Prisma.FlujoPasoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPasoPayload>
          }
          createMany: {
            args: Prisma.FlujoPasoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FlujoPasoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPasoPayload>[]
          }
          delete: {
            args: Prisma.FlujoPasoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPasoPayload>
          }
          update: {
            args: Prisma.FlujoPasoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPasoPayload>
          }
          deleteMany: {
            args: Prisma.FlujoPasoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FlujoPasoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.FlujoPasoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoPasoPayload>
          }
          aggregate: {
            args: Prisma.FlujoPasoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFlujoPaso>
          }
          groupBy: {
            args: Prisma.FlujoPasoGroupByArgs<ExtArgs>
            result: $Utils.Optional<FlujoPasoGroupByOutputType>[]
          }
          count: {
            args: Prisma.FlujoPasoCountArgs<ExtArgs>
            result: $Utils.Optional<FlujoPasoCountAggregateOutputType> | number
          }
        }
      }
      FlujoInstancia: {
        payload: Prisma.$FlujoInstanciaPayload<ExtArgs>
        fields: Prisma.FlujoInstanciaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FlujoInstanciaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FlujoInstanciaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPayload>
          }
          findFirst: {
            args: Prisma.FlujoInstanciaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FlujoInstanciaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPayload>
          }
          findMany: {
            args: Prisma.FlujoInstanciaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPayload>[]
          }
          create: {
            args: Prisma.FlujoInstanciaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPayload>
          }
          createMany: {
            args: Prisma.FlujoInstanciaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FlujoInstanciaCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPayload>[]
          }
          delete: {
            args: Prisma.FlujoInstanciaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPayload>
          }
          update: {
            args: Prisma.FlujoInstanciaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPayload>
          }
          deleteMany: {
            args: Prisma.FlujoInstanciaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FlujoInstanciaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.FlujoInstanciaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPayload>
          }
          aggregate: {
            args: Prisma.FlujoInstanciaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFlujoInstancia>
          }
          groupBy: {
            args: Prisma.FlujoInstanciaGroupByArgs<ExtArgs>
            result: $Utils.Optional<FlujoInstanciaGroupByOutputType>[]
          }
          count: {
            args: Prisma.FlujoInstanciaCountArgs<ExtArgs>
            result: $Utils.Optional<FlujoInstanciaCountAggregateOutputType> | number
          }
        }
      }
      FlujoInstanciaPaso: {
        payload: Prisma.$FlujoInstanciaPasoPayload<ExtArgs>
        fields: Prisma.FlujoInstanciaPasoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FlujoInstanciaPasoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPasoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FlujoInstanciaPasoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPasoPayload>
          }
          findFirst: {
            args: Prisma.FlujoInstanciaPasoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPasoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FlujoInstanciaPasoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPasoPayload>
          }
          findMany: {
            args: Prisma.FlujoInstanciaPasoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPasoPayload>[]
          }
          create: {
            args: Prisma.FlujoInstanciaPasoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPasoPayload>
          }
          createMany: {
            args: Prisma.FlujoInstanciaPasoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FlujoInstanciaPasoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPasoPayload>[]
          }
          delete: {
            args: Prisma.FlujoInstanciaPasoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPasoPayload>
          }
          update: {
            args: Prisma.FlujoInstanciaPasoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPasoPayload>
          }
          deleteMany: {
            args: Prisma.FlujoInstanciaPasoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FlujoInstanciaPasoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.FlujoInstanciaPasoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FlujoInstanciaPasoPayload>
          }
          aggregate: {
            args: Prisma.FlujoInstanciaPasoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFlujoInstanciaPaso>
          }
          groupBy: {
            args: Prisma.FlujoInstanciaPasoGroupByArgs<ExtArgs>
            result: $Utils.Optional<FlujoInstanciaPasoGroupByOutputType>[]
          }
          count: {
            args: Prisma.FlujoInstanciaPasoCountArgs<ExtArgs>
            result: $Utils.Optional<FlujoInstanciaPasoCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type OKRObjetivoCountOutputType
   */

  export type OKRObjetivoCountOutputType = {
    keyresults: number
  }

  export type OKRObjetivoCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    keyresults?: boolean | OKRObjetivoCountOutputTypeCountKeyresultsArgs
  }

  // Custom InputTypes
  /**
   * OKRObjetivoCountOutputType without action
   */
  export type OKRObjetivoCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRObjetivoCountOutputType
     */
    select?: OKRObjetivoCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * OKRObjetivoCountOutputType without action
   */
  export type OKRObjetivoCountOutputTypeCountKeyresultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OKRKeyResultWhereInput
  }


  /**
   * Count Type OKRKeyResultCountOutputType
   */

  export type OKRKeyResultCountOutputType = {
    checkins: number
  }

  export type OKRKeyResultCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    checkins?: boolean | OKRKeyResultCountOutputTypeCountCheckinsArgs
  }

  // Custom InputTypes
  /**
   * OKRKeyResultCountOutputType without action
   */
  export type OKRKeyResultCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRKeyResultCountOutputType
     */
    select?: OKRKeyResultCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * OKRKeyResultCountOutputType without action
   */
  export type OKRKeyResultCountOutputTypeCountCheckinsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OKRCheckinWhereInput
  }


  /**
   * Count Type FlujoCountOutputType
   */

  export type FlujoCountOutputType = {
    pasos: number
    instancias: number
  }

  export type FlujoCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pasos?: boolean | FlujoCountOutputTypeCountPasosArgs
    instancias?: boolean | FlujoCountOutputTypeCountInstanciasArgs
  }

  // Custom InputTypes
  /**
   * FlujoCountOutputType without action
   */
  export type FlujoCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoCountOutputType
     */
    select?: FlujoCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * FlujoCountOutputType without action
   */
  export type FlujoCountOutputTypeCountPasosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FlujoPasoWhereInput
  }

  /**
   * FlujoCountOutputType without action
   */
  export type FlujoCountOutputTypeCountInstanciasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FlujoInstanciaWhereInput
  }


  /**
   * Count Type FlujoInstanciaCountOutputType
   */

  export type FlujoInstanciaCountOutputType = {
    pasos: number
  }

  export type FlujoInstanciaCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pasos?: boolean | FlujoInstanciaCountOutputTypeCountPasosArgs
  }

  // Custom InputTypes
  /**
   * FlujoInstanciaCountOutputType without action
   */
  export type FlujoInstanciaCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstanciaCountOutputType
     */
    select?: FlujoInstanciaCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * FlujoInstanciaCountOutputType without action
   */
  export type FlujoInstanciaCountOutputTypeCountPasosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FlujoInstanciaPasoWhereInput
  }


  /**
   * Models
   */

  /**
   * Model OKRObjetivo
   */

  export type AggregateOKRObjetivo = {
    _count: OKRObjetivoCountAggregateOutputType | null
    _avg: OKRObjetivoAvgAggregateOutputType | null
    _sum: OKRObjetivoSumAggregateOutputType | null
    _min: OKRObjetivoMinAggregateOutputType | null
    _max: OKRObjetivoMaxAggregateOutputType | null
  }

  export type OKRObjetivoAvgAggregateOutputType = {
    id: number | null
    responsable_id: number | null
  }

  export type OKRObjetivoSumAggregateOutputType = {
    id: number | null
    responsable_id: number | null
  }

  export type OKRObjetivoMinAggregateOutputType = {
    id: number | null
    titulo: string | null
    descripcion: string | null
    periodo: string | null
    area: string | null
    responsable_id: number | null
    estado: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type OKRObjetivoMaxAggregateOutputType = {
    id: number | null
    titulo: string | null
    descripcion: string | null
    periodo: string | null
    area: string | null
    responsable_id: number | null
    estado: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type OKRObjetivoCountAggregateOutputType = {
    id: number
    titulo: number
    descripcion: number
    periodo: number
    area: number
    responsable_id: number
    estado: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type OKRObjetivoAvgAggregateInputType = {
    id?: true
    responsable_id?: true
  }

  export type OKRObjetivoSumAggregateInputType = {
    id?: true
    responsable_id?: true
  }

  export type OKRObjetivoMinAggregateInputType = {
    id?: true
    titulo?: true
    descripcion?: true
    periodo?: true
    area?: true
    responsable_id?: true
    estado?: true
    created_at?: true
    updated_at?: true
  }

  export type OKRObjetivoMaxAggregateInputType = {
    id?: true
    titulo?: true
    descripcion?: true
    periodo?: true
    area?: true
    responsable_id?: true
    estado?: true
    created_at?: true
    updated_at?: true
  }

  export type OKRObjetivoCountAggregateInputType = {
    id?: true
    titulo?: true
    descripcion?: true
    periodo?: true
    area?: true
    responsable_id?: true
    estado?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type OKRObjetivoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OKRObjetivo to aggregate.
     */
    where?: OKRObjetivoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OKRObjetivos to fetch.
     */
    orderBy?: OKRObjetivoOrderByWithRelationInput | OKRObjetivoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OKRObjetivoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OKRObjetivos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OKRObjetivos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OKRObjetivos
    **/
    _count?: true | OKRObjetivoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OKRObjetivoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OKRObjetivoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OKRObjetivoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OKRObjetivoMaxAggregateInputType
  }

  export type GetOKRObjetivoAggregateType<T extends OKRObjetivoAggregateArgs> = {
        [P in keyof T & keyof AggregateOKRObjetivo]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOKRObjetivo[P]>
      : GetScalarType<T[P], AggregateOKRObjetivo[P]>
  }




  export type OKRObjetivoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OKRObjetivoWhereInput
    orderBy?: OKRObjetivoOrderByWithAggregationInput | OKRObjetivoOrderByWithAggregationInput[]
    by: OKRObjetivoScalarFieldEnum[] | OKRObjetivoScalarFieldEnum
    having?: OKRObjetivoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OKRObjetivoCountAggregateInputType | true
    _avg?: OKRObjetivoAvgAggregateInputType
    _sum?: OKRObjetivoSumAggregateInputType
    _min?: OKRObjetivoMinAggregateInputType
    _max?: OKRObjetivoMaxAggregateInputType
  }

  export type OKRObjetivoGroupByOutputType = {
    id: number
    titulo: string
    descripcion: string | null
    periodo: string
    area: string
    responsable_id: number
    estado: string
    created_at: Date
    updated_at: Date
    _count: OKRObjetivoCountAggregateOutputType | null
    _avg: OKRObjetivoAvgAggregateOutputType | null
    _sum: OKRObjetivoSumAggregateOutputType | null
    _min: OKRObjetivoMinAggregateOutputType | null
    _max: OKRObjetivoMaxAggregateOutputType | null
  }

  type GetOKRObjetivoGroupByPayload<T extends OKRObjetivoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OKRObjetivoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OKRObjetivoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OKRObjetivoGroupByOutputType[P]>
            : GetScalarType<T[P], OKRObjetivoGroupByOutputType[P]>
        }
      >
    >


  export type OKRObjetivoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    titulo?: boolean
    descripcion?: boolean
    periodo?: boolean
    area?: boolean
    responsable_id?: boolean
    estado?: boolean
    created_at?: boolean
    updated_at?: boolean
    keyresults?: boolean | OKRObjetivo$keyresultsArgs<ExtArgs>
    _count?: boolean | OKRObjetivoCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["oKRObjetivo"]>

  export type OKRObjetivoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    titulo?: boolean
    descripcion?: boolean
    periodo?: boolean
    area?: boolean
    responsable_id?: boolean
    estado?: boolean
    created_at?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["oKRObjetivo"]>

  export type OKRObjetivoSelectScalar = {
    id?: boolean
    titulo?: boolean
    descripcion?: boolean
    periodo?: boolean
    area?: boolean
    responsable_id?: boolean
    estado?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type OKRObjetivoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    keyresults?: boolean | OKRObjetivo$keyresultsArgs<ExtArgs>
    _count?: boolean | OKRObjetivoCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type OKRObjetivoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $OKRObjetivoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OKRObjetivo"
    objects: {
      keyresults: Prisma.$OKRKeyResultPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      titulo: string
      descripcion: string | null
      periodo: string
      area: string
      responsable_id: number
      estado: string
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["oKRObjetivo"]>
    composites: {}
  }

  type OKRObjetivoGetPayload<S extends boolean | null | undefined | OKRObjetivoDefaultArgs> = $Result.GetResult<Prisma.$OKRObjetivoPayload, S>

  type OKRObjetivoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<OKRObjetivoFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: OKRObjetivoCountAggregateInputType | true
    }

  export interface OKRObjetivoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OKRObjetivo'], meta: { name: 'OKRObjetivo' } }
    /**
     * Find zero or one OKRObjetivo that matches the filter.
     * @param {OKRObjetivoFindUniqueArgs} args - Arguments to find a OKRObjetivo
     * @example
     * // Get one OKRObjetivo
     * const oKRObjetivo = await prisma.oKRObjetivo.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OKRObjetivoFindUniqueArgs>(args: SelectSubset<T, OKRObjetivoFindUniqueArgs<ExtArgs>>): Prisma__OKRObjetivoClient<$Result.GetResult<Prisma.$OKRObjetivoPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one OKRObjetivo that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {OKRObjetivoFindUniqueOrThrowArgs} args - Arguments to find a OKRObjetivo
     * @example
     * // Get one OKRObjetivo
     * const oKRObjetivo = await prisma.oKRObjetivo.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OKRObjetivoFindUniqueOrThrowArgs>(args: SelectSubset<T, OKRObjetivoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OKRObjetivoClient<$Result.GetResult<Prisma.$OKRObjetivoPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first OKRObjetivo that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRObjetivoFindFirstArgs} args - Arguments to find a OKRObjetivo
     * @example
     * // Get one OKRObjetivo
     * const oKRObjetivo = await prisma.oKRObjetivo.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OKRObjetivoFindFirstArgs>(args?: SelectSubset<T, OKRObjetivoFindFirstArgs<ExtArgs>>): Prisma__OKRObjetivoClient<$Result.GetResult<Prisma.$OKRObjetivoPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first OKRObjetivo that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRObjetivoFindFirstOrThrowArgs} args - Arguments to find a OKRObjetivo
     * @example
     * // Get one OKRObjetivo
     * const oKRObjetivo = await prisma.oKRObjetivo.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OKRObjetivoFindFirstOrThrowArgs>(args?: SelectSubset<T, OKRObjetivoFindFirstOrThrowArgs<ExtArgs>>): Prisma__OKRObjetivoClient<$Result.GetResult<Prisma.$OKRObjetivoPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more OKRObjetivos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRObjetivoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OKRObjetivos
     * const oKRObjetivos = await prisma.oKRObjetivo.findMany()
     * 
     * // Get first 10 OKRObjetivos
     * const oKRObjetivos = await prisma.oKRObjetivo.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const oKRObjetivoWithIdOnly = await prisma.oKRObjetivo.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OKRObjetivoFindManyArgs>(args?: SelectSubset<T, OKRObjetivoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OKRObjetivoPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a OKRObjetivo.
     * @param {OKRObjetivoCreateArgs} args - Arguments to create a OKRObjetivo.
     * @example
     * // Create one OKRObjetivo
     * const OKRObjetivo = await prisma.oKRObjetivo.create({
     *   data: {
     *     // ... data to create a OKRObjetivo
     *   }
     * })
     * 
     */
    create<T extends OKRObjetivoCreateArgs>(args: SelectSubset<T, OKRObjetivoCreateArgs<ExtArgs>>): Prisma__OKRObjetivoClient<$Result.GetResult<Prisma.$OKRObjetivoPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many OKRObjetivos.
     * @param {OKRObjetivoCreateManyArgs} args - Arguments to create many OKRObjetivos.
     * @example
     * // Create many OKRObjetivos
     * const oKRObjetivo = await prisma.oKRObjetivo.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OKRObjetivoCreateManyArgs>(args?: SelectSubset<T, OKRObjetivoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OKRObjetivos and returns the data saved in the database.
     * @param {OKRObjetivoCreateManyAndReturnArgs} args - Arguments to create many OKRObjetivos.
     * @example
     * // Create many OKRObjetivos
     * const oKRObjetivo = await prisma.oKRObjetivo.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OKRObjetivos and only return the `id`
     * const oKRObjetivoWithIdOnly = await prisma.oKRObjetivo.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OKRObjetivoCreateManyAndReturnArgs>(args?: SelectSubset<T, OKRObjetivoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OKRObjetivoPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a OKRObjetivo.
     * @param {OKRObjetivoDeleteArgs} args - Arguments to delete one OKRObjetivo.
     * @example
     * // Delete one OKRObjetivo
     * const OKRObjetivo = await prisma.oKRObjetivo.delete({
     *   where: {
     *     // ... filter to delete one OKRObjetivo
     *   }
     * })
     * 
     */
    delete<T extends OKRObjetivoDeleteArgs>(args: SelectSubset<T, OKRObjetivoDeleteArgs<ExtArgs>>): Prisma__OKRObjetivoClient<$Result.GetResult<Prisma.$OKRObjetivoPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one OKRObjetivo.
     * @param {OKRObjetivoUpdateArgs} args - Arguments to update one OKRObjetivo.
     * @example
     * // Update one OKRObjetivo
     * const oKRObjetivo = await prisma.oKRObjetivo.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OKRObjetivoUpdateArgs>(args: SelectSubset<T, OKRObjetivoUpdateArgs<ExtArgs>>): Prisma__OKRObjetivoClient<$Result.GetResult<Prisma.$OKRObjetivoPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more OKRObjetivos.
     * @param {OKRObjetivoDeleteManyArgs} args - Arguments to filter OKRObjetivos to delete.
     * @example
     * // Delete a few OKRObjetivos
     * const { count } = await prisma.oKRObjetivo.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OKRObjetivoDeleteManyArgs>(args?: SelectSubset<T, OKRObjetivoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OKRObjetivos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRObjetivoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OKRObjetivos
     * const oKRObjetivo = await prisma.oKRObjetivo.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OKRObjetivoUpdateManyArgs>(args: SelectSubset<T, OKRObjetivoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one OKRObjetivo.
     * @param {OKRObjetivoUpsertArgs} args - Arguments to update or create a OKRObjetivo.
     * @example
     * // Update or create a OKRObjetivo
     * const oKRObjetivo = await prisma.oKRObjetivo.upsert({
     *   create: {
     *     // ... data to create a OKRObjetivo
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OKRObjetivo we want to update
     *   }
     * })
     */
    upsert<T extends OKRObjetivoUpsertArgs>(args: SelectSubset<T, OKRObjetivoUpsertArgs<ExtArgs>>): Prisma__OKRObjetivoClient<$Result.GetResult<Prisma.$OKRObjetivoPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of OKRObjetivos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRObjetivoCountArgs} args - Arguments to filter OKRObjetivos to count.
     * @example
     * // Count the number of OKRObjetivos
     * const count = await prisma.oKRObjetivo.count({
     *   where: {
     *     // ... the filter for the OKRObjetivos we want to count
     *   }
     * })
    **/
    count<T extends OKRObjetivoCountArgs>(
      args?: Subset<T, OKRObjetivoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OKRObjetivoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OKRObjetivo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRObjetivoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OKRObjetivoAggregateArgs>(args: Subset<T, OKRObjetivoAggregateArgs>): Prisma.PrismaPromise<GetOKRObjetivoAggregateType<T>>

    /**
     * Group by OKRObjetivo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRObjetivoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OKRObjetivoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OKRObjetivoGroupByArgs['orderBy'] }
        : { orderBy?: OKRObjetivoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OKRObjetivoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOKRObjetivoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OKRObjetivo model
   */
  readonly fields: OKRObjetivoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OKRObjetivo.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OKRObjetivoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    keyresults<T extends OKRObjetivo$keyresultsArgs<ExtArgs> = {}>(args?: Subset<T, OKRObjetivo$keyresultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OKRKeyResultPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the OKRObjetivo model
   */ 
  interface OKRObjetivoFieldRefs {
    readonly id: FieldRef<"OKRObjetivo", 'Int'>
    readonly titulo: FieldRef<"OKRObjetivo", 'String'>
    readonly descripcion: FieldRef<"OKRObjetivo", 'String'>
    readonly periodo: FieldRef<"OKRObjetivo", 'String'>
    readonly area: FieldRef<"OKRObjetivo", 'String'>
    readonly responsable_id: FieldRef<"OKRObjetivo", 'Int'>
    readonly estado: FieldRef<"OKRObjetivo", 'String'>
    readonly created_at: FieldRef<"OKRObjetivo", 'DateTime'>
    readonly updated_at: FieldRef<"OKRObjetivo", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OKRObjetivo findUnique
   */
  export type OKRObjetivoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRObjetivo
     */
    select?: OKRObjetivoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRObjetivoInclude<ExtArgs> | null
    /**
     * Filter, which OKRObjetivo to fetch.
     */
    where: OKRObjetivoWhereUniqueInput
  }

  /**
   * OKRObjetivo findUniqueOrThrow
   */
  export type OKRObjetivoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRObjetivo
     */
    select?: OKRObjetivoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRObjetivoInclude<ExtArgs> | null
    /**
     * Filter, which OKRObjetivo to fetch.
     */
    where: OKRObjetivoWhereUniqueInput
  }

  /**
   * OKRObjetivo findFirst
   */
  export type OKRObjetivoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRObjetivo
     */
    select?: OKRObjetivoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRObjetivoInclude<ExtArgs> | null
    /**
     * Filter, which OKRObjetivo to fetch.
     */
    where?: OKRObjetivoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OKRObjetivos to fetch.
     */
    orderBy?: OKRObjetivoOrderByWithRelationInput | OKRObjetivoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OKRObjetivos.
     */
    cursor?: OKRObjetivoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OKRObjetivos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OKRObjetivos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OKRObjetivos.
     */
    distinct?: OKRObjetivoScalarFieldEnum | OKRObjetivoScalarFieldEnum[]
  }

  /**
   * OKRObjetivo findFirstOrThrow
   */
  export type OKRObjetivoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRObjetivo
     */
    select?: OKRObjetivoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRObjetivoInclude<ExtArgs> | null
    /**
     * Filter, which OKRObjetivo to fetch.
     */
    where?: OKRObjetivoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OKRObjetivos to fetch.
     */
    orderBy?: OKRObjetivoOrderByWithRelationInput | OKRObjetivoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OKRObjetivos.
     */
    cursor?: OKRObjetivoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OKRObjetivos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OKRObjetivos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OKRObjetivos.
     */
    distinct?: OKRObjetivoScalarFieldEnum | OKRObjetivoScalarFieldEnum[]
  }

  /**
   * OKRObjetivo findMany
   */
  export type OKRObjetivoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRObjetivo
     */
    select?: OKRObjetivoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRObjetivoInclude<ExtArgs> | null
    /**
     * Filter, which OKRObjetivos to fetch.
     */
    where?: OKRObjetivoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OKRObjetivos to fetch.
     */
    orderBy?: OKRObjetivoOrderByWithRelationInput | OKRObjetivoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OKRObjetivos.
     */
    cursor?: OKRObjetivoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OKRObjetivos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OKRObjetivos.
     */
    skip?: number
    distinct?: OKRObjetivoScalarFieldEnum | OKRObjetivoScalarFieldEnum[]
  }

  /**
   * OKRObjetivo create
   */
  export type OKRObjetivoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRObjetivo
     */
    select?: OKRObjetivoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRObjetivoInclude<ExtArgs> | null
    /**
     * The data needed to create a OKRObjetivo.
     */
    data: XOR<OKRObjetivoCreateInput, OKRObjetivoUncheckedCreateInput>
  }

  /**
   * OKRObjetivo createMany
   */
  export type OKRObjetivoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OKRObjetivos.
     */
    data: OKRObjetivoCreateManyInput | OKRObjetivoCreateManyInput[]
  }

  /**
   * OKRObjetivo createManyAndReturn
   */
  export type OKRObjetivoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRObjetivo
     */
    select?: OKRObjetivoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many OKRObjetivos.
     */
    data: OKRObjetivoCreateManyInput | OKRObjetivoCreateManyInput[]
  }

  /**
   * OKRObjetivo update
   */
  export type OKRObjetivoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRObjetivo
     */
    select?: OKRObjetivoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRObjetivoInclude<ExtArgs> | null
    /**
     * The data needed to update a OKRObjetivo.
     */
    data: XOR<OKRObjetivoUpdateInput, OKRObjetivoUncheckedUpdateInput>
    /**
     * Choose, which OKRObjetivo to update.
     */
    where: OKRObjetivoWhereUniqueInput
  }

  /**
   * OKRObjetivo updateMany
   */
  export type OKRObjetivoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OKRObjetivos.
     */
    data: XOR<OKRObjetivoUpdateManyMutationInput, OKRObjetivoUncheckedUpdateManyInput>
    /**
     * Filter which OKRObjetivos to update
     */
    where?: OKRObjetivoWhereInput
  }

  /**
   * OKRObjetivo upsert
   */
  export type OKRObjetivoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRObjetivo
     */
    select?: OKRObjetivoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRObjetivoInclude<ExtArgs> | null
    /**
     * The filter to search for the OKRObjetivo to update in case it exists.
     */
    where: OKRObjetivoWhereUniqueInput
    /**
     * In case the OKRObjetivo found by the `where` argument doesn't exist, create a new OKRObjetivo with this data.
     */
    create: XOR<OKRObjetivoCreateInput, OKRObjetivoUncheckedCreateInput>
    /**
     * In case the OKRObjetivo was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OKRObjetivoUpdateInput, OKRObjetivoUncheckedUpdateInput>
  }

  /**
   * OKRObjetivo delete
   */
  export type OKRObjetivoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRObjetivo
     */
    select?: OKRObjetivoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRObjetivoInclude<ExtArgs> | null
    /**
     * Filter which OKRObjetivo to delete.
     */
    where: OKRObjetivoWhereUniqueInput
  }

  /**
   * OKRObjetivo deleteMany
   */
  export type OKRObjetivoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OKRObjetivos to delete
     */
    where?: OKRObjetivoWhereInput
  }

  /**
   * OKRObjetivo.keyresults
   */
  export type OKRObjetivo$keyresultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRKeyResult
     */
    select?: OKRKeyResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRKeyResultInclude<ExtArgs> | null
    where?: OKRKeyResultWhereInput
    orderBy?: OKRKeyResultOrderByWithRelationInput | OKRKeyResultOrderByWithRelationInput[]
    cursor?: OKRKeyResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OKRKeyResultScalarFieldEnum | OKRKeyResultScalarFieldEnum[]
  }

  /**
   * OKRObjetivo without action
   */
  export type OKRObjetivoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRObjetivo
     */
    select?: OKRObjetivoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRObjetivoInclude<ExtArgs> | null
  }


  /**
   * Model OKRKeyResult
   */

  export type AggregateOKRKeyResult = {
    _count: OKRKeyResultCountAggregateOutputType | null
    _avg: OKRKeyResultAvgAggregateOutputType | null
    _sum: OKRKeyResultSumAggregateOutputType | null
    _min: OKRKeyResultMinAggregateOutputType | null
    _max: OKRKeyResultMaxAggregateOutputType | null
  }

  export type OKRKeyResultAvgAggregateOutputType = {
    id: number | null
    objetivo_id: number | null
    valor_base: number | null
    valor_target: number | null
    valor_actual: number | null
  }

  export type OKRKeyResultSumAggregateOutputType = {
    id: number | null
    objetivo_id: number | null
    valor_base: number | null
    valor_target: number | null
    valor_actual: number | null
  }

  export type OKRKeyResultMinAggregateOutputType = {
    id: number | null
    objetivo_id: number | null
    descripcion: string | null
    valor_base: number | null
    valor_target: number | null
    valor_actual: number | null
    tipo: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type OKRKeyResultMaxAggregateOutputType = {
    id: number | null
    objetivo_id: number | null
    descripcion: string | null
    valor_base: number | null
    valor_target: number | null
    valor_actual: number | null
    tipo: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type OKRKeyResultCountAggregateOutputType = {
    id: number
    objetivo_id: number
    descripcion: number
    valor_base: number
    valor_target: number
    valor_actual: number
    tipo: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type OKRKeyResultAvgAggregateInputType = {
    id?: true
    objetivo_id?: true
    valor_base?: true
    valor_target?: true
    valor_actual?: true
  }

  export type OKRKeyResultSumAggregateInputType = {
    id?: true
    objetivo_id?: true
    valor_base?: true
    valor_target?: true
    valor_actual?: true
  }

  export type OKRKeyResultMinAggregateInputType = {
    id?: true
    objetivo_id?: true
    descripcion?: true
    valor_base?: true
    valor_target?: true
    valor_actual?: true
    tipo?: true
    created_at?: true
    updated_at?: true
  }

  export type OKRKeyResultMaxAggregateInputType = {
    id?: true
    objetivo_id?: true
    descripcion?: true
    valor_base?: true
    valor_target?: true
    valor_actual?: true
    tipo?: true
    created_at?: true
    updated_at?: true
  }

  export type OKRKeyResultCountAggregateInputType = {
    id?: true
    objetivo_id?: true
    descripcion?: true
    valor_base?: true
    valor_target?: true
    valor_actual?: true
    tipo?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type OKRKeyResultAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OKRKeyResult to aggregate.
     */
    where?: OKRKeyResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OKRKeyResults to fetch.
     */
    orderBy?: OKRKeyResultOrderByWithRelationInput | OKRKeyResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OKRKeyResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OKRKeyResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OKRKeyResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OKRKeyResults
    **/
    _count?: true | OKRKeyResultCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OKRKeyResultAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OKRKeyResultSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OKRKeyResultMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OKRKeyResultMaxAggregateInputType
  }

  export type GetOKRKeyResultAggregateType<T extends OKRKeyResultAggregateArgs> = {
        [P in keyof T & keyof AggregateOKRKeyResult]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOKRKeyResult[P]>
      : GetScalarType<T[P], AggregateOKRKeyResult[P]>
  }




  export type OKRKeyResultGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OKRKeyResultWhereInput
    orderBy?: OKRKeyResultOrderByWithAggregationInput | OKRKeyResultOrderByWithAggregationInput[]
    by: OKRKeyResultScalarFieldEnum[] | OKRKeyResultScalarFieldEnum
    having?: OKRKeyResultScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OKRKeyResultCountAggregateInputType | true
    _avg?: OKRKeyResultAvgAggregateInputType
    _sum?: OKRKeyResultSumAggregateInputType
    _min?: OKRKeyResultMinAggregateInputType
    _max?: OKRKeyResultMaxAggregateInputType
  }

  export type OKRKeyResultGroupByOutputType = {
    id: number
    objetivo_id: number
    descripcion: string
    valor_base: number
    valor_target: number
    valor_actual: number
    tipo: string
    created_at: Date
    updated_at: Date
    _count: OKRKeyResultCountAggregateOutputType | null
    _avg: OKRKeyResultAvgAggregateOutputType | null
    _sum: OKRKeyResultSumAggregateOutputType | null
    _min: OKRKeyResultMinAggregateOutputType | null
    _max: OKRKeyResultMaxAggregateOutputType | null
  }

  type GetOKRKeyResultGroupByPayload<T extends OKRKeyResultGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OKRKeyResultGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OKRKeyResultGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OKRKeyResultGroupByOutputType[P]>
            : GetScalarType<T[P], OKRKeyResultGroupByOutputType[P]>
        }
      >
    >


  export type OKRKeyResultSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    objetivo_id?: boolean
    descripcion?: boolean
    valor_base?: boolean
    valor_target?: boolean
    valor_actual?: boolean
    tipo?: boolean
    created_at?: boolean
    updated_at?: boolean
    objetivo?: boolean | OKRObjetivoDefaultArgs<ExtArgs>
    checkins?: boolean | OKRKeyResult$checkinsArgs<ExtArgs>
    _count?: boolean | OKRKeyResultCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["oKRKeyResult"]>

  export type OKRKeyResultSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    objetivo_id?: boolean
    descripcion?: boolean
    valor_base?: boolean
    valor_target?: boolean
    valor_actual?: boolean
    tipo?: boolean
    created_at?: boolean
    updated_at?: boolean
    objetivo?: boolean | OKRObjetivoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["oKRKeyResult"]>

  export type OKRKeyResultSelectScalar = {
    id?: boolean
    objetivo_id?: boolean
    descripcion?: boolean
    valor_base?: boolean
    valor_target?: boolean
    valor_actual?: boolean
    tipo?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type OKRKeyResultInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    objetivo?: boolean | OKRObjetivoDefaultArgs<ExtArgs>
    checkins?: boolean | OKRKeyResult$checkinsArgs<ExtArgs>
    _count?: boolean | OKRKeyResultCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type OKRKeyResultIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    objetivo?: boolean | OKRObjetivoDefaultArgs<ExtArgs>
  }

  export type $OKRKeyResultPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OKRKeyResult"
    objects: {
      objetivo: Prisma.$OKRObjetivoPayload<ExtArgs>
      checkins: Prisma.$OKRCheckinPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      objetivo_id: number
      descripcion: string
      valor_base: number
      valor_target: number
      valor_actual: number
      tipo: string
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["oKRKeyResult"]>
    composites: {}
  }

  type OKRKeyResultGetPayload<S extends boolean | null | undefined | OKRKeyResultDefaultArgs> = $Result.GetResult<Prisma.$OKRKeyResultPayload, S>

  type OKRKeyResultCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<OKRKeyResultFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: OKRKeyResultCountAggregateInputType | true
    }

  export interface OKRKeyResultDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OKRKeyResult'], meta: { name: 'OKRKeyResult' } }
    /**
     * Find zero or one OKRKeyResult that matches the filter.
     * @param {OKRKeyResultFindUniqueArgs} args - Arguments to find a OKRKeyResult
     * @example
     * // Get one OKRKeyResult
     * const oKRKeyResult = await prisma.oKRKeyResult.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OKRKeyResultFindUniqueArgs>(args: SelectSubset<T, OKRKeyResultFindUniqueArgs<ExtArgs>>): Prisma__OKRKeyResultClient<$Result.GetResult<Prisma.$OKRKeyResultPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one OKRKeyResult that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {OKRKeyResultFindUniqueOrThrowArgs} args - Arguments to find a OKRKeyResult
     * @example
     * // Get one OKRKeyResult
     * const oKRKeyResult = await prisma.oKRKeyResult.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OKRKeyResultFindUniqueOrThrowArgs>(args: SelectSubset<T, OKRKeyResultFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OKRKeyResultClient<$Result.GetResult<Prisma.$OKRKeyResultPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first OKRKeyResult that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRKeyResultFindFirstArgs} args - Arguments to find a OKRKeyResult
     * @example
     * // Get one OKRKeyResult
     * const oKRKeyResult = await prisma.oKRKeyResult.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OKRKeyResultFindFirstArgs>(args?: SelectSubset<T, OKRKeyResultFindFirstArgs<ExtArgs>>): Prisma__OKRKeyResultClient<$Result.GetResult<Prisma.$OKRKeyResultPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first OKRKeyResult that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRKeyResultFindFirstOrThrowArgs} args - Arguments to find a OKRKeyResult
     * @example
     * // Get one OKRKeyResult
     * const oKRKeyResult = await prisma.oKRKeyResult.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OKRKeyResultFindFirstOrThrowArgs>(args?: SelectSubset<T, OKRKeyResultFindFirstOrThrowArgs<ExtArgs>>): Prisma__OKRKeyResultClient<$Result.GetResult<Prisma.$OKRKeyResultPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more OKRKeyResults that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRKeyResultFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OKRKeyResults
     * const oKRKeyResults = await prisma.oKRKeyResult.findMany()
     * 
     * // Get first 10 OKRKeyResults
     * const oKRKeyResults = await prisma.oKRKeyResult.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const oKRKeyResultWithIdOnly = await prisma.oKRKeyResult.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OKRKeyResultFindManyArgs>(args?: SelectSubset<T, OKRKeyResultFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OKRKeyResultPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a OKRKeyResult.
     * @param {OKRKeyResultCreateArgs} args - Arguments to create a OKRKeyResult.
     * @example
     * // Create one OKRKeyResult
     * const OKRKeyResult = await prisma.oKRKeyResult.create({
     *   data: {
     *     // ... data to create a OKRKeyResult
     *   }
     * })
     * 
     */
    create<T extends OKRKeyResultCreateArgs>(args: SelectSubset<T, OKRKeyResultCreateArgs<ExtArgs>>): Prisma__OKRKeyResultClient<$Result.GetResult<Prisma.$OKRKeyResultPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many OKRKeyResults.
     * @param {OKRKeyResultCreateManyArgs} args - Arguments to create many OKRKeyResults.
     * @example
     * // Create many OKRKeyResults
     * const oKRKeyResult = await prisma.oKRKeyResult.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OKRKeyResultCreateManyArgs>(args?: SelectSubset<T, OKRKeyResultCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OKRKeyResults and returns the data saved in the database.
     * @param {OKRKeyResultCreateManyAndReturnArgs} args - Arguments to create many OKRKeyResults.
     * @example
     * // Create many OKRKeyResults
     * const oKRKeyResult = await prisma.oKRKeyResult.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OKRKeyResults and only return the `id`
     * const oKRKeyResultWithIdOnly = await prisma.oKRKeyResult.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OKRKeyResultCreateManyAndReturnArgs>(args?: SelectSubset<T, OKRKeyResultCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OKRKeyResultPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a OKRKeyResult.
     * @param {OKRKeyResultDeleteArgs} args - Arguments to delete one OKRKeyResult.
     * @example
     * // Delete one OKRKeyResult
     * const OKRKeyResult = await prisma.oKRKeyResult.delete({
     *   where: {
     *     // ... filter to delete one OKRKeyResult
     *   }
     * })
     * 
     */
    delete<T extends OKRKeyResultDeleteArgs>(args: SelectSubset<T, OKRKeyResultDeleteArgs<ExtArgs>>): Prisma__OKRKeyResultClient<$Result.GetResult<Prisma.$OKRKeyResultPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one OKRKeyResult.
     * @param {OKRKeyResultUpdateArgs} args - Arguments to update one OKRKeyResult.
     * @example
     * // Update one OKRKeyResult
     * const oKRKeyResult = await prisma.oKRKeyResult.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OKRKeyResultUpdateArgs>(args: SelectSubset<T, OKRKeyResultUpdateArgs<ExtArgs>>): Prisma__OKRKeyResultClient<$Result.GetResult<Prisma.$OKRKeyResultPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more OKRKeyResults.
     * @param {OKRKeyResultDeleteManyArgs} args - Arguments to filter OKRKeyResults to delete.
     * @example
     * // Delete a few OKRKeyResults
     * const { count } = await prisma.oKRKeyResult.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OKRKeyResultDeleteManyArgs>(args?: SelectSubset<T, OKRKeyResultDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OKRKeyResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRKeyResultUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OKRKeyResults
     * const oKRKeyResult = await prisma.oKRKeyResult.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OKRKeyResultUpdateManyArgs>(args: SelectSubset<T, OKRKeyResultUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one OKRKeyResult.
     * @param {OKRKeyResultUpsertArgs} args - Arguments to update or create a OKRKeyResult.
     * @example
     * // Update or create a OKRKeyResult
     * const oKRKeyResult = await prisma.oKRKeyResult.upsert({
     *   create: {
     *     // ... data to create a OKRKeyResult
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OKRKeyResult we want to update
     *   }
     * })
     */
    upsert<T extends OKRKeyResultUpsertArgs>(args: SelectSubset<T, OKRKeyResultUpsertArgs<ExtArgs>>): Prisma__OKRKeyResultClient<$Result.GetResult<Prisma.$OKRKeyResultPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of OKRKeyResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRKeyResultCountArgs} args - Arguments to filter OKRKeyResults to count.
     * @example
     * // Count the number of OKRKeyResults
     * const count = await prisma.oKRKeyResult.count({
     *   where: {
     *     // ... the filter for the OKRKeyResults we want to count
     *   }
     * })
    **/
    count<T extends OKRKeyResultCountArgs>(
      args?: Subset<T, OKRKeyResultCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OKRKeyResultCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OKRKeyResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRKeyResultAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OKRKeyResultAggregateArgs>(args: Subset<T, OKRKeyResultAggregateArgs>): Prisma.PrismaPromise<GetOKRKeyResultAggregateType<T>>

    /**
     * Group by OKRKeyResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRKeyResultGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OKRKeyResultGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OKRKeyResultGroupByArgs['orderBy'] }
        : { orderBy?: OKRKeyResultGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OKRKeyResultGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOKRKeyResultGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OKRKeyResult model
   */
  readonly fields: OKRKeyResultFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OKRKeyResult.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OKRKeyResultClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    objetivo<T extends OKRObjetivoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OKRObjetivoDefaultArgs<ExtArgs>>): Prisma__OKRObjetivoClient<$Result.GetResult<Prisma.$OKRObjetivoPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    checkins<T extends OKRKeyResult$checkinsArgs<ExtArgs> = {}>(args?: Subset<T, OKRKeyResult$checkinsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OKRCheckinPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the OKRKeyResult model
   */ 
  interface OKRKeyResultFieldRefs {
    readonly id: FieldRef<"OKRKeyResult", 'Int'>
    readonly objetivo_id: FieldRef<"OKRKeyResult", 'Int'>
    readonly descripcion: FieldRef<"OKRKeyResult", 'String'>
    readonly valor_base: FieldRef<"OKRKeyResult", 'Float'>
    readonly valor_target: FieldRef<"OKRKeyResult", 'Float'>
    readonly valor_actual: FieldRef<"OKRKeyResult", 'Float'>
    readonly tipo: FieldRef<"OKRKeyResult", 'String'>
    readonly created_at: FieldRef<"OKRKeyResult", 'DateTime'>
    readonly updated_at: FieldRef<"OKRKeyResult", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OKRKeyResult findUnique
   */
  export type OKRKeyResultFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRKeyResult
     */
    select?: OKRKeyResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRKeyResultInclude<ExtArgs> | null
    /**
     * Filter, which OKRKeyResult to fetch.
     */
    where: OKRKeyResultWhereUniqueInput
  }

  /**
   * OKRKeyResult findUniqueOrThrow
   */
  export type OKRKeyResultFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRKeyResult
     */
    select?: OKRKeyResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRKeyResultInclude<ExtArgs> | null
    /**
     * Filter, which OKRKeyResult to fetch.
     */
    where: OKRKeyResultWhereUniqueInput
  }

  /**
   * OKRKeyResult findFirst
   */
  export type OKRKeyResultFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRKeyResult
     */
    select?: OKRKeyResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRKeyResultInclude<ExtArgs> | null
    /**
     * Filter, which OKRKeyResult to fetch.
     */
    where?: OKRKeyResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OKRKeyResults to fetch.
     */
    orderBy?: OKRKeyResultOrderByWithRelationInput | OKRKeyResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OKRKeyResults.
     */
    cursor?: OKRKeyResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OKRKeyResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OKRKeyResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OKRKeyResults.
     */
    distinct?: OKRKeyResultScalarFieldEnum | OKRKeyResultScalarFieldEnum[]
  }

  /**
   * OKRKeyResult findFirstOrThrow
   */
  export type OKRKeyResultFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRKeyResult
     */
    select?: OKRKeyResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRKeyResultInclude<ExtArgs> | null
    /**
     * Filter, which OKRKeyResult to fetch.
     */
    where?: OKRKeyResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OKRKeyResults to fetch.
     */
    orderBy?: OKRKeyResultOrderByWithRelationInput | OKRKeyResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OKRKeyResults.
     */
    cursor?: OKRKeyResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OKRKeyResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OKRKeyResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OKRKeyResults.
     */
    distinct?: OKRKeyResultScalarFieldEnum | OKRKeyResultScalarFieldEnum[]
  }

  /**
   * OKRKeyResult findMany
   */
  export type OKRKeyResultFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRKeyResult
     */
    select?: OKRKeyResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRKeyResultInclude<ExtArgs> | null
    /**
     * Filter, which OKRKeyResults to fetch.
     */
    where?: OKRKeyResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OKRKeyResults to fetch.
     */
    orderBy?: OKRKeyResultOrderByWithRelationInput | OKRKeyResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OKRKeyResults.
     */
    cursor?: OKRKeyResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OKRKeyResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OKRKeyResults.
     */
    skip?: number
    distinct?: OKRKeyResultScalarFieldEnum | OKRKeyResultScalarFieldEnum[]
  }

  /**
   * OKRKeyResult create
   */
  export type OKRKeyResultCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRKeyResult
     */
    select?: OKRKeyResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRKeyResultInclude<ExtArgs> | null
    /**
     * The data needed to create a OKRKeyResult.
     */
    data: XOR<OKRKeyResultCreateInput, OKRKeyResultUncheckedCreateInput>
  }

  /**
   * OKRKeyResult createMany
   */
  export type OKRKeyResultCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OKRKeyResults.
     */
    data: OKRKeyResultCreateManyInput | OKRKeyResultCreateManyInput[]
  }

  /**
   * OKRKeyResult createManyAndReturn
   */
  export type OKRKeyResultCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRKeyResult
     */
    select?: OKRKeyResultSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many OKRKeyResults.
     */
    data: OKRKeyResultCreateManyInput | OKRKeyResultCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRKeyResultIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * OKRKeyResult update
   */
  export type OKRKeyResultUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRKeyResult
     */
    select?: OKRKeyResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRKeyResultInclude<ExtArgs> | null
    /**
     * The data needed to update a OKRKeyResult.
     */
    data: XOR<OKRKeyResultUpdateInput, OKRKeyResultUncheckedUpdateInput>
    /**
     * Choose, which OKRKeyResult to update.
     */
    where: OKRKeyResultWhereUniqueInput
  }

  /**
   * OKRKeyResult updateMany
   */
  export type OKRKeyResultUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OKRKeyResults.
     */
    data: XOR<OKRKeyResultUpdateManyMutationInput, OKRKeyResultUncheckedUpdateManyInput>
    /**
     * Filter which OKRKeyResults to update
     */
    where?: OKRKeyResultWhereInput
  }

  /**
   * OKRKeyResult upsert
   */
  export type OKRKeyResultUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRKeyResult
     */
    select?: OKRKeyResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRKeyResultInclude<ExtArgs> | null
    /**
     * The filter to search for the OKRKeyResult to update in case it exists.
     */
    where: OKRKeyResultWhereUniqueInput
    /**
     * In case the OKRKeyResult found by the `where` argument doesn't exist, create a new OKRKeyResult with this data.
     */
    create: XOR<OKRKeyResultCreateInput, OKRKeyResultUncheckedCreateInput>
    /**
     * In case the OKRKeyResult was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OKRKeyResultUpdateInput, OKRKeyResultUncheckedUpdateInput>
  }

  /**
   * OKRKeyResult delete
   */
  export type OKRKeyResultDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRKeyResult
     */
    select?: OKRKeyResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRKeyResultInclude<ExtArgs> | null
    /**
     * Filter which OKRKeyResult to delete.
     */
    where: OKRKeyResultWhereUniqueInput
  }

  /**
   * OKRKeyResult deleteMany
   */
  export type OKRKeyResultDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OKRKeyResults to delete
     */
    where?: OKRKeyResultWhereInput
  }

  /**
   * OKRKeyResult.checkins
   */
  export type OKRKeyResult$checkinsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRCheckin
     */
    select?: OKRCheckinSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRCheckinInclude<ExtArgs> | null
    where?: OKRCheckinWhereInput
    orderBy?: OKRCheckinOrderByWithRelationInput | OKRCheckinOrderByWithRelationInput[]
    cursor?: OKRCheckinWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OKRCheckinScalarFieldEnum | OKRCheckinScalarFieldEnum[]
  }

  /**
   * OKRKeyResult without action
   */
  export type OKRKeyResultDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRKeyResult
     */
    select?: OKRKeyResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRKeyResultInclude<ExtArgs> | null
  }


  /**
   * Model OKRCheckin
   */

  export type AggregateOKRCheckin = {
    _count: OKRCheckinCountAggregateOutputType | null
    _avg: OKRCheckinAvgAggregateOutputType | null
    _sum: OKRCheckinSumAggregateOutputType | null
    _min: OKRCheckinMinAggregateOutputType | null
    _max: OKRCheckinMaxAggregateOutputType | null
  }

  export type OKRCheckinAvgAggregateOutputType = {
    id: number | null
    keyresult_id: number | null
    valor: number | null
    usuario_id: number | null
  }

  export type OKRCheckinSumAggregateOutputType = {
    id: number | null
    keyresult_id: number | null
    valor: number | null
    usuario_id: number | null
  }

  export type OKRCheckinMinAggregateOutputType = {
    id: number | null
    keyresult_id: number | null
    valor: number | null
    comentario: string | null
    usuario_id: number | null
    created_at: Date | null
  }

  export type OKRCheckinMaxAggregateOutputType = {
    id: number | null
    keyresult_id: number | null
    valor: number | null
    comentario: string | null
    usuario_id: number | null
    created_at: Date | null
  }

  export type OKRCheckinCountAggregateOutputType = {
    id: number
    keyresult_id: number
    valor: number
    comentario: number
    usuario_id: number
    created_at: number
    _all: number
  }


  export type OKRCheckinAvgAggregateInputType = {
    id?: true
    keyresult_id?: true
    valor?: true
    usuario_id?: true
  }

  export type OKRCheckinSumAggregateInputType = {
    id?: true
    keyresult_id?: true
    valor?: true
    usuario_id?: true
  }

  export type OKRCheckinMinAggregateInputType = {
    id?: true
    keyresult_id?: true
    valor?: true
    comentario?: true
    usuario_id?: true
    created_at?: true
  }

  export type OKRCheckinMaxAggregateInputType = {
    id?: true
    keyresult_id?: true
    valor?: true
    comentario?: true
    usuario_id?: true
    created_at?: true
  }

  export type OKRCheckinCountAggregateInputType = {
    id?: true
    keyresult_id?: true
    valor?: true
    comentario?: true
    usuario_id?: true
    created_at?: true
    _all?: true
  }

  export type OKRCheckinAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OKRCheckin to aggregate.
     */
    where?: OKRCheckinWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OKRCheckins to fetch.
     */
    orderBy?: OKRCheckinOrderByWithRelationInput | OKRCheckinOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OKRCheckinWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OKRCheckins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OKRCheckins.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OKRCheckins
    **/
    _count?: true | OKRCheckinCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OKRCheckinAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OKRCheckinSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OKRCheckinMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OKRCheckinMaxAggregateInputType
  }

  export type GetOKRCheckinAggregateType<T extends OKRCheckinAggregateArgs> = {
        [P in keyof T & keyof AggregateOKRCheckin]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOKRCheckin[P]>
      : GetScalarType<T[P], AggregateOKRCheckin[P]>
  }




  export type OKRCheckinGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OKRCheckinWhereInput
    orderBy?: OKRCheckinOrderByWithAggregationInput | OKRCheckinOrderByWithAggregationInput[]
    by: OKRCheckinScalarFieldEnum[] | OKRCheckinScalarFieldEnum
    having?: OKRCheckinScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OKRCheckinCountAggregateInputType | true
    _avg?: OKRCheckinAvgAggregateInputType
    _sum?: OKRCheckinSumAggregateInputType
    _min?: OKRCheckinMinAggregateInputType
    _max?: OKRCheckinMaxAggregateInputType
  }

  export type OKRCheckinGroupByOutputType = {
    id: number
    keyresult_id: number
    valor: number
    comentario: string | null
    usuario_id: number
    created_at: Date
    _count: OKRCheckinCountAggregateOutputType | null
    _avg: OKRCheckinAvgAggregateOutputType | null
    _sum: OKRCheckinSumAggregateOutputType | null
    _min: OKRCheckinMinAggregateOutputType | null
    _max: OKRCheckinMaxAggregateOutputType | null
  }

  type GetOKRCheckinGroupByPayload<T extends OKRCheckinGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OKRCheckinGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OKRCheckinGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OKRCheckinGroupByOutputType[P]>
            : GetScalarType<T[P], OKRCheckinGroupByOutputType[P]>
        }
      >
    >


  export type OKRCheckinSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    keyresult_id?: boolean
    valor?: boolean
    comentario?: boolean
    usuario_id?: boolean
    created_at?: boolean
    keyresult?: boolean | OKRKeyResultDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["oKRCheckin"]>

  export type OKRCheckinSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    keyresult_id?: boolean
    valor?: boolean
    comentario?: boolean
    usuario_id?: boolean
    created_at?: boolean
    keyresult?: boolean | OKRKeyResultDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["oKRCheckin"]>

  export type OKRCheckinSelectScalar = {
    id?: boolean
    keyresult_id?: boolean
    valor?: boolean
    comentario?: boolean
    usuario_id?: boolean
    created_at?: boolean
  }

  export type OKRCheckinInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    keyresult?: boolean | OKRKeyResultDefaultArgs<ExtArgs>
  }
  export type OKRCheckinIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    keyresult?: boolean | OKRKeyResultDefaultArgs<ExtArgs>
  }

  export type $OKRCheckinPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OKRCheckin"
    objects: {
      keyresult: Prisma.$OKRKeyResultPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      keyresult_id: number
      valor: number
      comentario: string | null
      usuario_id: number
      created_at: Date
    }, ExtArgs["result"]["oKRCheckin"]>
    composites: {}
  }

  type OKRCheckinGetPayload<S extends boolean | null | undefined | OKRCheckinDefaultArgs> = $Result.GetResult<Prisma.$OKRCheckinPayload, S>

  type OKRCheckinCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<OKRCheckinFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: OKRCheckinCountAggregateInputType | true
    }

  export interface OKRCheckinDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OKRCheckin'], meta: { name: 'OKRCheckin' } }
    /**
     * Find zero or one OKRCheckin that matches the filter.
     * @param {OKRCheckinFindUniqueArgs} args - Arguments to find a OKRCheckin
     * @example
     * // Get one OKRCheckin
     * const oKRCheckin = await prisma.oKRCheckin.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OKRCheckinFindUniqueArgs>(args: SelectSubset<T, OKRCheckinFindUniqueArgs<ExtArgs>>): Prisma__OKRCheckinClient<$Result.GetResult<Prisma.$OKRCheckinPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one OKRCheckin that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {OKRCheckinFindUniqueOrThrowArgs} args - Arguments to find a OKRCheckin
     * @example
     * // Get one OKRCheckin
     * const oKRCheckin = await prisma.oKRCheckin.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OKRCheckinFindUniqueOrThrowArgs>(args: SelectSubset<T, OKRCheckinFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OKRCheckinClient<$Result.GetResult<Prisma.$OKRCheckinPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first OKRCheckin that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRCheckinFindFirstArgs} args - Arguments to find a OKRCheckin
     * @example
     * // Get one OKRCheckin
     * const oKRCheckin = await prisma.oKRCheckin.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OKRCheckinFindFirstArgs>(args?: SelectSubset<T, OKRCheckinFindFirstArgs<ExtArgs>>): Prisma__OKRCheckinClient<$Result.GetResult<Prisma.$OKRCheckinPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first OKRCheckin that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRCheckinFindFirstOrThrowArgs} args - Arguments to find a OKRCheckin
     * @example
     * // Get one OKRCheckin
     * const oKRCheckin = await prisma.oKRCheckin.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OKRCheckinFindFirstOrThrowArgs>(args?: SelectSubset<T, OKRCheckinFindFirstOrThrowArgs<ExtArgs>>): Prisma__OKRCheckinClient<$Result.GetResult<Prisma.$OKRCheckinPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more OKRCheckins that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRCheckinFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OKRCheckins
     * const oKRCheckins = await prisma.oKRCheckin.findMany()
     * 
     * // Get first 10 OKRCheckins
     * const oKRCheckins = await prisma.oKRCheckin.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const oKRCheckinWithIdOnly = await prisma.oKRCheckin.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OKRCheckinFindManyArgs>(args?: SelectSubset<T, OKRCheckinFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OKRCheckinPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a OKRCheckin.
     * @param {OKRCheckinCreateArgs} args - Arguments to create a OKRCheckin.
     * @example
     * // Create one OKRCheckin
     * const OKRCheckin = await prisma.oKRCheckin.create({
     *   data: {
     *     // ... data to create a OKRCheckin
     *   }
     * })
     * 
     */
    create<T extends OKRCheckinCreateArgs>(args: SelectSubset<T, OKRCheckinCreateArgs<ExtArgs>>): Prisma__OKRCheckinClient<$Result.GetResult<Prisma.$OKRCheckinPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many OKRCheckins.
     * @param {OKRCheckinCreateManyArgs} args - Arguments to create many OKRCheckins.
     * @example
     * // Create many OKRCheckins
     * const oKRCheckin = await prisma.oKRCheckin.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OKRCheckinCreateManyArgs>(args?: SelectSubset<T, OKRCheckinCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OKRCheckins and returns the data saved in the database.
     * @param {OKRCheckinCreateManyAndReturnArgs} args - Arguments to create many OKRCheckins.
     * @example
     * // Create many OKRCheckins
     * const oKRCheckin = await prisma.oKRCheckin.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OKRCheckins and only return the `id`
     * const oKRCheckinWithIdOnly = await prisma.oKRCheckin.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OKRCheckinCreateManyAndReturnArgs>(args?: SelectSubset<T, OKRCheckinCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OKRCheckinPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a OKRCheckin.
     * @param {OKRCheckinDeleteArgs} args - Arguments to delete one OKRCheckin.
     * @example
     * // Delete one OKRCheckin
     * const OKRCheckin = await prisma.oKRCheckin.delete({
     *   where: {
     *     // ... filter to delete one OKRCheckin
     *   }
     * })
     * 
     */
    delete<T extends OKRCheckinDeleteArgs>(args: SelectSubset<T, OKRCheckinDeleteArgs<ExtArgs>>): Prisma__OKRCheckinClient<$Result.GetResult<Prisma.$OKRCheckinPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one OKRCheckin.
     * @param {OKRCheckinUpdateArgs} args - Arguments to update one OKRCheckin.
     * @example
     * // Update one OKRCheckin
     * const oKRCheckin = await prisma.oKRCheckin.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OKRCheckinUpdateArgs>(args: SelectSubset<T, OKRCheckinUpdateArgs<ExtArgs>>): Prisma__OKRCheckinClient<$Result.GetResult<Prisma.$OKRCheckinPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more OKRCheckins.
     * @param {OKRCheckinDeleteManyArgs} args - Arguments to filter OKRCheckins to delete.
     * @example
     * // Delete a few OKRCheckins
     * const { count } = await prisma.oKRCheckin.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OKRCheckinDeleteManyArgs>(args?: SelectSubset<T, OKRCheckinDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OKRCheckins.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRCheckinUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OKRCheckins
     * const oKRCheckin = await prisma.oKRCheckin.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OKRCheckinUpdateManyArgs>(args: SelectSubset<T, OKRCheckinUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one OKRCheckin.
     * @param {OKRCheckinUpsertArgs} args - Arguments to update or create a OKRCheckin.
     * @example
     * // Update or create a OKRCheckin
     * const oKRCheckin = await prisma.oKRCheckin.upsert({
     *   create: {
     *     // ... data to create a OKRCheckin
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OKRCheckin we want to update
     *   }
     * })
     */
    upsert<T extends OKRCheckinUpsertArgs>(args: SelectSubset<T, OKRCheckinUpsertArgs<ExtArgs>>): Prisma__OKRCheckinClient<$Result.GetResult<Prisma.$OKRCheckinPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of OKRCheckins.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRCheckinCountArgs} args - Arguments to filter OKRCheckins to count.
     * @example
     * // Count the number of OKRCheckins
     * const count = await prisma.oKRCheckin.count({
     *   where: {
     *     // ... the filter for the OKRCheckins we want to count
     *   }
     * })
    **/
    count<T extends OKRCheckinCountArgs>(
      args?: Subset<T, OKRCheckinCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OKRCheckinCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OKRCheckin.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRCheckinAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OKRCheckinAggregateArgs>(args: Subset<T, OKRCheckinAggregateArgs>): Prisma.PrismaPromise<GetOKRCheckinAggregateType<T>>

    /**
     * Group by OKRCheckin.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OKRCheckinGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OKRCheckinGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OKRCheckinGroupByArgs['orderBy'] }
        : { orderBy?: OKRCheckinGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OKRCheckinGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOKRCheckinGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OKRCheckin model
   */
  readonly fields: OKRCheckinFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OKRCheckin.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OKRCheckinClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    keyresult<T extends OKRKeyResultDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OKRKeyResultDefaultArgs<ExtArgs>>): Prisma__OKRKeyResultClient<$Result.GetResult<Prisma.$OKRKeyResultPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the OKRCheckin model
   */ 
  interface OKRCheckinFieldRefs {
    readonly id: FieldRef<"OKRCheckin", 'Int'>
    readonly keyresult_id: FieldRef<"OKRCheckin", 'Int'>
    readonly valor: FieldRef<"OKRCheckin", 'Float'>
    readonly comentario: FieldRef<"OKRCheckin", 'String'>
    readonly usuario_id: FieldRef<"OKRCheckin", 'Int'>
    readonly created_at: FieldRef<"OKRCheckin", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OKRCheckin findUnique
   */
  export type OKRCheckinFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRCheckin
     */
    select?: OKRCheckinSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRCheckinInclude<ExtArgs> | null
    /**
     * Filter, which OKRCheckin to fetch.
     */
    where: OKRCheckinWhereUniqueInput
  }

  /**
   * OKRCheckin findUniqueOrThrow
   */
  export type OKRCheckinFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRCheckin
     */
    select?: OKRCheckinSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRCheckinInclude<ExtArgs> | null
    /**
     * Filter, which OKRCheckin to fetch.
     */
    where: OKRCheckinWhereUniqueInput
  }

  /**
   * OKRCheckin findFirst
   */
  export type OKRCheckinFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRCheckin
     */
    select?: OKRCheckinSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRCheckinInclude<ExtArgs> | null
    /**
     * Filter, which OKRCheckin to fetch.
     */
    where?: OKRCheckinWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OKRCheckins to fetch.
     */
    orderBy?: OKRCheckinOrderByWithRelationInput | OKRCheckinOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OKRCheckins.
     */
    cursor?: OKRCheckinWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OKRCheckins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OKRCheckins.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OKRCheckins.
     */
    distinct?: OKRCheckinScalarFieldEnum | OKRCheckinScalarFieldEnum[]
  }

  /**
   * OKRCheckin findFirstOrThrow
   */
  export type OKRCheckinFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRCheckin
     */
    select?: OKRCheckinSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRCheckinInclude<ExtArgs> | null
    /**
     * Filter, which OKRCheckin to fetch.
     */
    where?: OKRCheckinWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OKRCheckins to fetch.
     */
    orderBy?: OKRCheckinOrderByWithRelationInput | OKRCheckinOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OKRCheckins.
     */
    cursor?: OKRCheckinWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OKRCheckins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OKRCheckins.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OKRCheckins.
     */
    distinct?: OKRCheckinScalarFieldEnum | OKRCheckinScalarFieldEnum[]
  }

  /**
   * OKRCheckin findMany
   */
  export type OKRCheckinFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRCheckin
     */
    select?: OKRCheckinSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRCheckinInclude<ExtArgs> | null
    /**
     * Filter, which OKRCheckins to fetch.
     */
    where?: OKRCheckinWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OKRCheckins to fetch.
     */
    orderBy?: OKRCheckinOrderByWithRelationInput | OKRCheckinOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OKRCheckins.
     */
    cursor?: OKRCheckinWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OKRCheckins from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OKRCheckins.
     */
    skip?: number
    distinct?: OKRCheckinScalarFieldEnum | OKRCheckinScalarFieldEnum[]
  }

  /**
   * OKRCheckin create
   */
  export type OKRCheckinCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRCheckin
     */
    select?: OKRCheckinSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRCheckinInclude<ExtArgs> | null
    /**
     * The data needed to create a OKRCheckin.
     */
    data: XOR<OKRCheckinCreateInput, OKRCheckinUncheckedCreateInput>
  }

  /**
   * OKRCheckin createMany
   */
  export type OKRCheckinCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OKRCheckins.
     */
    data: OKRCheckinCreateManyInput | OKRCheckinCreateManyInput[]
  }

  /**
   * OKRCheckin createManyAndReturn
   */
  export type OKRCheckinCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRCheckin
     */
    select?: OKRCheckinSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many OKRCheckins.
     */
    data: OKRCheckinCreateManyInput | OKRCheckinCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRCheckinIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * OKRCheckin update
   */
  export type OKRCheckinUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRCheckin
     */
    select?: OKRCheckinSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRCheckinInclude<ExtArgs> | null
    /**
     * The data needed to update a OKRCheckin.
     */
    data: XOR<OKRCheckinUpdateInput, OKRCheckinUncheckedUpdateInput>
    /**
     * Choose, which OKRCheckin to update.
     */
    where: OKRCheckinWhereUniqueInput
  }

  /**
   * OKRCheckin updateMany
   */
  export type OKRCheckinUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OKRCheckins.
     */
    data: XOR<OKRCheckinUpdateManyMutationInput, OKRCheckinUncheckedUpdateManyInput>
    /**
     * Filter which OKRCheckins to update
     */
    where?: OKRCheckinWhereInput
  }

  /**
   * OKRCheckin upsert
   */
  export type OKRCheckinUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRCheckin
     */
    select?: OKRCheckinSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRCheckinInclude<ExtArgs> | null
    /**
     * The filter to search for the OKRCheckin to update in case it exists.
     */
    where: OKRCheckinWhereUniqueInput
    /**
     * In case the OKRCheckin found by the `where` argument doesn't exist, create a new OKRCheckin with this data.
     */
    create: XOR<OKRCheckinCreateInput, OKRCheckinUncheckedCreateInput>
    /**
     * In case the OKRCheckin was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OKRCheckinUpdateInput, OKRCheckinUncheckedUpdateInput>
  }

  /**
   * OKRCheckin delete
   */
  export type OKRCheckinDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRCheckin
     */
    select?: OKRCheckinSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRCheckinInclude<ExtArgs> | null
    /**
     * Filter which OKRCheckin to delete.
     */
    where: OKRCheckinWhereUniqueInput
  }

  /**
   * OKRCheckin deleteMany
   */
  export type OKRCheckinDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OKRCheckins to delete
     */
    where?: OKRCheckinWhereInput
  }

  /**
   * OKRCheckin without action
   */
  export type OKRCheckinDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OKRCheckin
     */
    select?: OKRCheckinSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OKRCheckinInclude<ExtArgs> | null
  }


  /**
   * Model Curso
   */

  export type AggregateCurso = {
    _count: CursoCountAggregateOutputType | null
    _avg: CursoAvgAggregateOutputType | null
    _sum: CursoSumAggregateOutputType | null
    _min: CursoMinAggregateOutputType | null
    _max: CursoMaxAggregateOutputType | null
  }

  export type CursoAvgAggregateOutputType = {
    id: number | null
  }

  export type CursoSumAggregateOutputType = {
    id: number | null
  }

  export type CursoMinAggregateOutputType = {
    id: number | null
    nombre: string | null
    area: string | null
    descripcion: string | null
    estado: string | null
    fecha_lanzamiento: Date | null
    brochure_url: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type CursoMaxAggregateOutputType = {
    id: number | null
    nombre: string | null
    area: string | null
    descripcion: string | null
    estado: string | null
    fecha_lanzamiento: Date | null
    brochure_url: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type CursoCountAggregateOutputType = {
    id: number
    nombre: number
    area: number
    descripcion: number
    estado: number
    fecha_lanzamiento: number
    brochure_url: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type CursoAvgAggregateInputType = {
    id?: true
  }

  export type CursoSumAggregateInputType = {
    id?: true
  }

  export type CursoMinAggregateInputType = {
    id?: true
    nombre?: true
    area?: true
    descripcion?: true
    estado?: true
    fecha_lanzamiento?: true
    brochure_url?: true
    created_at?: true
    updated_at?: true
  }

  export type CursoMaxAggregateInputType = {
    id?: true
    nombre?: true
    area?: true
    descripcion?: true
    estado?: true
    fecha_lanzamiento?: true
    brochure_url?: true
    created_at?: true
    updated_at?: true
  }

  export type CursoCountAggregateInputType = {
    id?: true
    nombre?: true
    area?: true
    descripcion?: true
    estado?: true
    fecha_lanzamiento?: true
    brochure_url?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type CursoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Curso to aggregate.
     */
    where?: CursoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cursos to fetch.
     */
    orderBy?: CursoOrderByWithRelationInput | CursoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CursoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cursos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cursos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Cursos
    **/
    _count?: true | CursoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CursoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CursoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CursoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CursoMaxAggregateInputType
  }

  export type GetCursoAggregateType<T extends CursoAggregateArgs> = {
        [P in keyof T & keyof AggregateCurso]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCurso[P]>
      : GetScalarType<T[P], AggregateCurso[P]>
  }




  export type CursoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CursoWhereInput
    orderBy?: CursoOrderByWithAggregationInput | CursoOrderByWithAggregationInput[]
    by: CursoScalarFieldEnum[] | CursoScalarFieldEnum
    having?: CursoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CursoCountAggregateInputType | true
    _avg?: CursoAvgAggregateInputType
    _sum?: CursoSumAggregateInputType
    _min?: CursoMinAggregateInputType
    _max?: CursoMaxAggregateInputType
  }

  export type CursoGroupByOutputType = {
    id: number
    nombre: string
    area: string
    descripcion: string | null
    estado: string
    fecha_lanzamiento: Date | null
    brochure_url: string | null
    created_at: Date
    updated_at: Date
    _count: CursoCountAggregateOutputType | null
    _avg: CursoAvgAggregateOutputType | null
    _sum: CursoSumAggregateOutputType | null
    _min: CursoMinAggregateOutputType | null
    _max: CursoMaxAggregateOutputType | null
  }

  type GetCursoGroupByPayload<T extends CursoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CursoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CursoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CursoGroupByOutputType[P]>
            : GetScalarType<T[P], CursoGroupByOutputType[P]>
        }
      >
    >


  export type CursoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    area?: boolean
    descripcion?: boolean
    estado?: boolean
    fecha_lanzamiento?: boolean
    brochure_url?: boolean
    created_at?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["curso"]>

  export type CursoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    area?: boolean
    descripcion?: boolean
    estado?: boolean
    fecha_lanzamiento?: boolean
    brochure_url?: boolean
    created_at?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["curso"]>

  export type CursoSelectScalar = {
    id?: boolean
    nombre?: boolean
    area?: boolean
    descripcion?: boolean
    estado?: boolean
    fecha_lanzamiento?: boolean
    brochure_url?: boolean
    created_at?: boolean
    updated_at?: boolean
  }


  export type $CursoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Curso"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nombre: string
      area: string
      descripcion: string | null
      estado: string
      fecha_lanzamiento: Date | null
      brochure_url: string | null
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["curso"]>
    composites: {}
  }

  type CursoGetPayload<S extends boolean | null | undefined | CursoDefaultArgs> = $Result.GetResult<Prisma.$CursoPayload, S>

  type CursoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CursoFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CursoCountAggregateInputType | true
    }

  export interface CursoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Curso'], meta: { name: 'Curso' } }
    /**
     * Find zero or one Curso that matches the filter.
     * @param {CursoFindUniqueArgs} args - Arguments to find a Curso
     * @example
     * // Get one Curso
     * const curso = await prisma.curso.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CursoFindUniqueArgs>(args: SelectSubset<T, CursoFindUniqueArgs<ExtArgs>>): Prisma__CursoClient<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Curso that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CursoFindUniqueOrThrowArgs} args - Arguments to find a Curso
     * @example
     * // Get one Curso
     * const curso = await prisma.curso.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CursoFindUniqueOrThrowArgs>(args: SelectSubset<T, CursoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CursoClient<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Curso that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CursoFindFirstArgs} args - Arguments to find a Curso
     * @example
     * // Get one Curso
     * const curso = await prisma.curso.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CursoFindFirstArgs>(args?: SelectSubset<T, CursoFindFirstArgs<ExtArgs>>): Prisma__CursoClient<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Curso that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CursoFindFirstOrThrowArgs} args - Arguments to find a Curso
     * @example
     * // Get one Curso
     * const curso = await prisma.curso.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CursoFindFirstOrThrowArgs>(args?: SelectSubset<T, CursoFindFirstOrThrowArgs<ExtArgs>>): Prisma__CursoClient<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Cursos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CursoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Cursos
     * const cursos = await prisma.curso.findMany()
     * 
     * // Get first 10 Cursos
     * const cursos = await prisma.curso.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const cursoWithIdOnly = await prisma.curso.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CursoFindManyArgs>(args?: SelectSubset<T, CursoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Curso.
     * @param {CursoCreateArgs} args - Arguments to create a Curso.
     * @example
     * // Create one Curso
     * const Curso = await prisma.curso.create({
     *   data: {
     *     // ... data to create a Curso
     *   }
     * })
     * 
     */
    create<T extends CursoCreateArgs>(args: SelectSubset<T, CursoCreateArgs<ExtArgs>>): Prisma__CursoClient<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Cursos.
     * @param {CursoCreateManyArgs} args - Arguments to create many Cursos.
     * @example
     * // Create many Cursos
     * const curso = await prisma.curso.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CursoCreateManyArgs>(args?: SelectSubset<T, CursoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Cursos and returns the data saved in the database.
     * @param {CursoCreateManyAndReturnArgs} args - Arguments to create many Cursos.
     * @example
     * // Create many Cursos
     * const curso = await prisma.curso.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Cursos and only return the `id`
     * const cursoWithIdOnly = await prisma.curso.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CursoCreateManyAndReturnArgs>(args?: SelectSubset<T, CursoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Curso.
     * @param {CursoDeleteArgs} args - Arguments to delete one Curso.
     * @example
     * // Delete one Curso
     * const Curso = await prisma.curso.delete({
     *   where: {
     *     // ... filter to delete one Curso
     *   }
     * })
     * 
     */
    delete<T extends CursoDeleteArgs>(args: SelectSubset<T, CursoDeleteArgs<ExtArgs>>): Prisma__CursoClient<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Curso.
     * @param {CursoUpdateArgs} args - Arguments to update one Curso.
     * @example
     * // Update one Curso
     * const curso = await prisma.curso.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CursoUpdateArgs>(args: SelectSubset<T, CursoUpdateArgs<ExtArgs>>): Prisma__CursoClient<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Cursos.
     * @param {CursoDeleteManyArgs} args - Arguments to filter Cursos to delete.
     * @example
     * // Delete a few Cursos
     * const { count } = await prisma.curso.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CursoDeleteManyArgs>(args?: SelectSubset<T, CursoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Cursos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CursoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Cursos
     * const curso = await prisma.curso.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CursoUpdateManyArgs>(args: SelectSubset<T, CursoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Curso.
     * @param {CursoUpsertArgs} args - Arguments to update or create a Curso.
     * @example
     * // Update or create a Curso
     * const curso = await prisma.curso.upsert({
     *   create: {
     *     // ... data to create a Curso
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Curso we want to update
     *   }
     * })
     */
    upsert<T extends CursoUpsertArgs>(args: SelectSubset<T, CursoUpsertArgs<ExtArgs>>): Prisma__CursoClient<$Result.GetResult<Prisma.$CursoPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Cursos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CursoCountArgs} args - Arguments to filter Cursos to count.
     * @example
     * // Count the number of Cursos
     * const count = await prisma.curso.count({
     *   where: {
     *     // ... the filter for the Cursos we want to count
     *   }
     * })
    **/
    count<T extends CursoCountArgs>(
      args?: Subset<T, CursoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CursoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Curso.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CursoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CursoAggregateArgs>(args: Subset<T, CursoAggregateArgs>): Prisma.PrismaPromise<GetCursoAggregateType<T>>

    /**
     * Group by Curso.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CursoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CursoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CursoGroupByArgs['orderBy'] }
        : { orderBy?: CursoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CursoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCursoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Curso model
   */
  readonly fields: CursoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Curso.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CursoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Curso model
   */ 
  interface CursoFieldRefs {
    readonly id: FieldRef<"Curso", 'Int'>
    readonly nombre: FieldRef<"Curso", 'String'>
    readonly area: FieldRef<"Curso", 'String'>
    readonly descripcion: FieldRef<"Curso", 'String'>
    readonly estado: FieldRef<"Curso", 'String'>
    readonly fecha_lanzamiento: FieldRef<"Curso", 'DateTime'>
    readonly brochure_url: FieldRef<"Curso", 'String'>
    readonly created_at: FieldRef<"Curso", 'DateTime'>
    readonly updated_at: FieldRef<"Curso", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Curso findUnique
   */
  export type CursoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * Filter, which Curso to fetch.
     */
    where: CursoWhereUniqueInput
  }

  /**
   * Curso findUniqueOrThrow
   */
  export type CursoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * Filter, which Curso to fetch.
     */
    where: CursoWhereUniqueInput
  }

  /**
   * Curso findFirst
   */
  export type CursoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * Filter, which Curso to fetch.
     */
    where?: CursoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cursos to fetch.
     */
    orderBy?: CursoOrderByWithRelationInput | CursoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Cursos.
     */
    cursor?: CursoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cursos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cursos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Cursos.
     */
    distinct?: CursoScalarFieldEnum | CursoScalarFieldEnum[]
  }

  /**
   * Curso findFirstOrThrow
   */
  export type CursoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * Filter, which Curso to fetch.
     */
    where?: CursoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cursos to fetch.
     */
    orderBy?: CursoOrderByWithRelationInput | CursoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Cursos.
     */
    cursor?: CursoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cursos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cursos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Cursos.
     */
    distinct?: CursoScalarFieldEnum | CursoScalarFieldEnum[]
  }

  /**
   * Curso findMany
   */
  export type CursoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * Filter, which Cursos to fetch.
     */
    where?: CursoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Cursos to fetch.
     */
    orderBy?: CursoOrderByWithRelationInput | CursoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Cursos.
     */
    cursor?: CursoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Cursos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Cursos.
     */
    skip?: number
    distinct?: CursoScalarFieldEnum | CursoScalarFieldEnum[]
  }

  /**
   * Curso create
   */
  export type CursoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * The data needed to create a Curso.
     */
    data: XOR<CursoCreateInput, CursoUncheckedCreateInput>
  }

  /**
   * Curso createMany
   */
  export type CursoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Cursos.
     */
    data: CursoCreateManyInput | CursoCreateManyInput[]
  }

  /**
   * Curso createManyAndReturn
   */
  export type CursoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Cursos.
     */
    data: CursoCreateManyInput | CursoCreateManyInput[]
  }

  /**
   * Curso update
   */
  export type CursoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * The data needed to update a Curso.
     */
    data: XOR<CursoUpdateInput, CursoUncheckedUpdateInput>
    /**
     * Choose, which Curso to update.
     */
    where: CursoWhereUniqueInput
  }

  /**
   * Curso updateMany
   */
  export type CursoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Cursos.
     */
    data: XOR<CursoUpdateManyMutationInput, CursoUncheckedUpdateManyInput>
    /**
     * Filter which Cursos to update
     */
    where?: CursoWhereInput
  }

  /**
   * Curso upsert
   */
  export type CursoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * The filter to search for the Curso to update in case it exists.
     */
    where: CursoWhereUniqueInput
    /**
     * In case the Curso found by the `where` argument doesn't exist, create a new Curso with this data.
     */
    create: XOR<CursoCreateInput, CursoUncheckedCreateInput>
    /**
     * In case the Curso was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CursoUpdateInput, CursoUncheckedUpdateInput>
  }

  /**
   * Curso delete
   */
  export type CursoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
    /**
     * Filter which Curso to delete.
     */
    where: CursoWhereUniqueInput
  }

  /**
   * Curso deleteMany
   */
  export type CursoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Cursos to delete
     */
    where?: CursoWhereInput
  }

  /**
   * Curso without action
   */
  export type CursoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Curso
     */
    select?: CursoSelect<ExtArgs> | null
  }


  /**
   * Model Flujo
   */

  export type AggregateFlujo = {
    _count: FlujoCountAggregateOutputType | null
    _avg: FlujoAvgAggregateOutputType | null
    _sum: FlujoSumAggregateOutputType | null
    _min: FlujoMinAggregateOutputType | null
    _max: FlujoMaxAggregateOutputType | null
  }

  export type FlujoAvgAggregateOutputType = {
    id: number | null
  }

  export type FlujoSumAggregateOutputType = {
    id: number | null
  }

  export type FlujoMinAggregateOutputType = {
    id: number | null
    nombre: string | null
    descripcion: string | null
    tipo: string | null
    activo: boolean | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type FlujoMaxAggregateOutputType = {
    id: number | null
    nombre: string | null
    descripcion: string | null
    tipo: string | null
    activo: boolean | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type FlujoCountAggregateOutputType = {
    id: number
    nombre: number
    descripcion: number
    tipo: number
    activo: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type FlujoAvgAggregateInputType = {
    id?: true
  }

  export type FlujoSumAggregateInputType = {
    id?: true
  }

  export type FlujoMinAggregateInputType = {
    id?: true
    nombre?: true
    descripcion?: true
    tipo?: true
    activo?: true
    created_at?: true
    updated_at?: true
  }

  export type FlujoMaxAggregateInputType = {
    id?: true
    nombre?: true
    descripcion?: true
    tipo?: true
    activo?: true
    created_at?: true
    updated_at?: true
  }

  export type FlujoCountAggregateInputType = {
    id?: true
    nombre?: true
    descripcion?: true
    tipo?: true
    activo?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type FlujoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Flujo to aggregate.
     */
    where?: FlujoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Flujos to fetch.
     */
    orderBy?: FlujoOrderByWithRelationInput | FlujoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FlujoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Flujos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Flujos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Flujos
    **/
    _count?: true | FlujoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FlujoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FlujoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FlujoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FlujoMaxAggregateInputType
  }

  export type GetFlujoAggregateType<T extends FlujoAggregateArgs> = {
        [P in keyof T & keyof AggregateFlujo]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFlujo[P]>
      : GetScalarType<T[P], AggregateFlujo[P]>
  }




  export type FlujoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FlujoWhereInput
    orderBy?: FlujoOrderByWithAggregationInput | FlujoOrderByWithAggregationInput[]
    by: FlujoScalarFieldEnum[] | FlujoScalarFieldEnum
    having?: FlujoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FlujoCountAggregateInputType | true
    _avg?: FlujoAvgAggregateInputType
    _sum?: FlujoSumAggregateInputType
    _min?: FlujoMinAggregateInputType
    _max?: FlujoMaxAggregateInputType
  }

  export type FlujoGroupByOutputType = {
    id: number
    nombre: string
    descripcion: string | null
    tipo: string
    activo: boolean
    created_at: Date
    updated_at: Date
    _count: FlujoCountAggregateOutputType | null
    _avg: FlujoAvgAggregateOutputType | null
    _sum: FlujoSumAggregateOutputType | null
    _min: FlujoMinAggregateOutputType | null
    _max: FlujoMaxAggregateOutputType | null
  }

  type GetFlujoGroupByPayload<T extends FlujoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FlujoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FlujoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FlujoGroupByOutputType[P]>
            : GetScalarType<T[P], FlujoGroupByOutputType[P]>
        }
      >
    >


  export type FlujoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    descripcion?: boolean
    tipo?: boolean
    activo?: boolean
    created_at?: boolean
    updated_at?: boolean
    pasos?: boolean | Flujo$pasosArgs<ExtArgs>
    instancias?: boolean | Flujo$instanciasArgs<ExtArgs>
    _count?: boolean | FlujoCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["flujo"]>

  export type FlujoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombre?: boolean
    descripcion?: boolean
    tipo?: boolean
    activo?: boolean
    created_at?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["flujo"]>

  export type FlujoSelectScalar = {
    id?: boolean
    nombre?: boolean
    descripcion?: boolean
    tipo?: boolean
    activo?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type FlujoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pasos?: boolean | Flujo$pasosArgs<ExtArgs>
    instancias?: boolean | Flujo$instanciasArgs<ExtArgs>
    _count?: boolean | FlujoCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type FlujoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $FlujoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Flujo"
    objects: {
      pasos: Prisma.$FlujoPasoPayload<ExtArgs>[]
      instancias: Prisma.$FlujoInstanciaPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nombre: string
      descripcion: string | null
      tipo: string
      activo: boolean
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["flujo"]>
    composites: {}
  }

  type FlujoGetPayload<S extends boolean | null | undefined | FlujoDefaultArgs> = $Result.GetResult<Prisma.$FlujoPayload, S>

  type FlujoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<FlujoFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: FlujoCountAggregateInputType | true
    }

  export interface FlujoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Flujo'], meta: { name: 'Flujo' } }
    /**
     * Find zero or one Flujo that matches the filter.
     * @param {FlujoFindUniqueArgs} args - Arguments to find a Flujo
     * @example
     * // Get one Flujo
     * const flujo = await prisma.flujo.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FlujoFindUniqueArgs>(args: SelectSubset<T, FlujoFindUniqueArgs<ExtArgs>>): Prisma__FlujoClient<$Result.GetResult<Prisma.$FlujoPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Flujo that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {FlujoFindUniqueOrThrowArgs} args - Arguments to find a Flujo
     * @example
     * // Get one Flujo
     * const flujo = await prisma.flujo.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FlujoFindUniqueOrThrowArgs>(args: SelectSubset<T, FlujoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FlujoClient<$Result.GetResult<Prisma.$FlujoPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Flujo that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoFindFirstArgs} args - Arguments to find a Flujo
     * @example
     * // Get one Flujo
     * const flujo = await prisma.flujo.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FlujoFindFirstArgs>(args?: SelectSubset<T, FlujoFindFirstArgs<ExtArgs>>): Prisma__FlujoClient<$Result.GetResult<Prisma.$FlujoPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Flujo that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoFindFirstOrThrowArgs} args - Arguments to find a Flujo
     * @example
     * // Get one Flujo
     * const flujo = await prisma.flujo.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FlujoFindFirstOrThrowArgs>(args?: SelectSubset<T, FlujoFindFirstOrThrowArgs<ExtArgs>>): Prisma__FlujoClient<$Result.GetResult<Prisma.$FlujoPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Flujos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Flujos
     * const flujos = await prisma.flujo.findMany()
     * 
     * // Get first 10 Flujos
     * const flujos = await prisma.flujo.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const flujoWithIdOnly = await prisma.flujo.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FlujoFindManyArgs>(args?: SelectSubset<T, FlujoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FlujoPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Flujo.
     * @param {FlujoCreateArgs} args - Arguments to create a Flujo.
     * @example
     * // Create one Flujo
     * const Flujo = await prisma.flujo.create({
     *   data: {
     *     // ... data to create a Flujo
     *   }
     * })
     * 
     */
    create<T extends FlujoCreateArgs>(args: SelectSubset<T, FlujoCreateArgs<ExtArgs>>): Prisma__FlujoClient<$Result.GetResult<Prisma.$FlujoPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Flujos.
     * @param {FlujoCreateManyArgs} args - Arguments to create many Flujos.
     * @example
     * // Create many Flujos
     * const flujo = await prisma.flujo.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FlujoCreateManyArgs>(args?: SelectSubset<T, FlujoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Flujos and returns the data saved in the database.
     * @param {FlujoCreateManyAndReturnArgs} args - Arguments to create many Flujos.
     * @example
     * // Create many Flujos
     * const flujo = await prisma.flujo.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Flujos and only return the `id`
     * const flujoWithIdOnly = await prisma.flujo.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FlujoCreateManyAndReturnArgs>(args?: SelectSubset<T, FlujoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FlujoPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Flujo.
     * @param {FlujoDeleteArgs} args - Arguments to delete one Flujo.
     * @example
     * // Delete one Flujo
     * const Flujo = await prisma.flujo.delete({
     *   where: {
     *     // ... filter to delete one Flujo
     *   }
     * })
     * 
     */
    delete<T extends FlujoDeleteArgs>(args: SelectSubset<T, FlujoDeleteArgs<ExtArgs>>): Prisma__FlujoClient<$Result.GetResult<Prisma.$FlujoPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Flujo.
     * @param {FlujoUpdateArgs} args - Arguments to update one Flujo.
     * @example
     * // Update one Flujo
     * const flujo = await prisma.flujo.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FlujoUpdateArgs>(args: SelectSubset<T, FlujoUpdateArgs<ExtArgs>>): Prisma__FlujoClient<$Result.GetResult<Prisma.$FlujoPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Flujos.
     * @param {FlujoDeleteManyArgs} args - Arguments to filter Flujos to delete.
     * @example
     * // Delete a few Flujos
     * const { count } = await prisma.flujo.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FlujoDeleteManyArgs>(args?: SelectSubset<T, FlujoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Flujos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Flujos
     * const flujo = await prisma.flujo.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FlujoUpdateManyArgs>(args: SelectSubset<T, FlujoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Flujo.
     * @param {FlujoUpsertArgs} args - Arguments to update or create a Flujo.
     * @example
     * // Update or create a Flujo
     * const flujo = await prisma.flujo.upsert({
     *   create: {
     *     // ... data to create a Flujo
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Flujo we want to update
     *   }
     * })
     */
    upsert<T extends FlujoUpsertArgs>(args: SelectSubset<T, FlujoUpsertArgs<ExtArgs>>): Prisma__FlujoClient<$Result.GetResult<Prisma.$FlujoPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Flujos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoCountArgs} args - Arguments to filter Flujos to count.
     * @example
     * // Count the number of Flujos
     * const count = await prisma.flujo.count({
     *   where: {
     *     // ... the filter for the Flujos we want to count
     *   }
     * })
    **/
    count<T extends FlujoCountArgs>(
      args?: Subset<T, FlujoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FlujoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Flujo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FlujoAggregateArgs>(args: Subset<T, FlujoAggregateArgs>): Prisma.PrismaPromise<GetFlujoAggregateType<T>>

    /**
     * Group by Flujo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FlujoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FlujoGroupByArgs['orderBy'] }
        : { orderBy?: FlujoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FlujoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFlujoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Flujo model
   */
  readonly fields: FlujoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Flujo.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FlujoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    pasos<T extends Flujo$pasosArgs<ExtArgs> = {}>(args?: Subset<T, Flujo$pasosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FlujoPasoPayload<ExtArgs>, T, "findMany"> | Null>
    instancias<T extends Flujo$instanciasArgs<ExtArgs> = {}>(args?: Subset<T, Flujo$instanciasArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FlujoInstanciaPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Flujo model
   */ 
  interface FlujoFieldRefs {
    readonly id: FieldRef<"Flujo", 'Int'>
    readonly nombre: FieldRef<"Flujo", 'String'>
    readonly descripcion: FieldRef<"Flujo", 'String'>
    readonly tipo: FieldRef<"Flujo", 'String'>
    readonly activo: FieldRef<"Flujo", 'Boolean'>
    readonly created_at: FieldRef<"Flujo", 'DateTime'>
    readonly updated_at: FieldRef<"Flujo", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Flujo findUnique
   */
  export type FlujoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Flujo
     */
    select?: FlujoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInclude<ExtArgs> | null
    /**
     * Filter, which Flujo to fetch.
     */
    where: FlujoWhereUniqueInput
  }

  /**
   * Flujo findUniqueOrThrow
   */
  export type FlujoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Flujo
     */
    select?: FlujoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInclude<ExtArgs> | null
    /**
     * Filter, which Flujo to fetch.
     */
    where: FlujoWhereUniqueInput
  }

  /**
   * Flujo findFirst
   */
  export type FlujoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Flujo
     */
    select?: FlujoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInclude<ExtArgs> | null
    /**
     * Filter, which Flujo to fetch.
     */
    where?: FlujoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Flujos to fetch.
     */
    orderBy?: FlujoOrderByWithRelationInput | FlujoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Flujos.
     */
    cursor?: FlujoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Flujos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Flujos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Flujos.
     */
    distinct?: FlujoScalarFieldEnum | FlujoScalarFieldEnum[]
  }

  /**
   * Flujo findFirstOrThrow
   */
  export type FlujoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Flujo
     */
    select?: FlujoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInclude<ExtArgs> | null
    /**
     * Filter, which Flujo to fetch.
     */
    where?: FlujoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Flujos to fetch.
     */
    orderBy?: FlujoOrderByWithRelationInput | FlujoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Flujos.
     */
    cursor?: FlujoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Flujos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Flujos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Flujos.
     */
    distinct?: FlujoScalarFieldEnum | FlujoScalarFieldEnum[]
  }

  /**
   * Flujo findMany
   */
  export type FlujoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Flujo
     */
    select?: FlujoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInclude<ExtArgs> | null
    /**
     * Filter, which Flujos to fetch.
     */
    where?: FlujoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Flujos to fetch.
     */
    orderBy?: FlujoOrderByWithRelationInput | FlujoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Flujos.
     */
    cursor?: FlujoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Flujos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Flujos.
     */
    skip?: number
    distinct?: FlujoScalarFieldEnum | FlujoScalarFieldEnum[]
  }

  /**
   * Flujo create
   */
  export type FlujoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Flujo
     */
    select?: FlujoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInclude<ExtArgs> | null
    /**
     * The data needed to create a Flujo.
     */
    data: XOR<FlujoCreateInput, FlujoUncheckedCreateInput>
  }

  /**
   * Flujo createMany
   */
  export type FlujoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Flujos.
     */
    data: FlujoCreateManyInput | FlujoCreateManyInput[]
  }

  /**
   * Flujo createManyAndReturn
   */
  export type FlujoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Flujo
     */
    select?: FlujoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Flujos.
     */
    data: FlujoCreateManyInput | FlujoCreateManyInput[]
  }

  /**
   * Flujo update
   */
  export type FlujoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Flujo
     */
    select?: FlujoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInclude<ExtArgs> | null
    /**
     * The data needed to update a Flujo.
     */
    data: XOR<FlujoUpdateInput, FlujoUncheckedUpdateInput>
    /**
     * Choose, which Flujo to update.
     */
    where: FlujoWhereUniqueInput
  }

  /**
   * Flujo updateMany
   */
  export type FlujoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Flujos.
     */
    data: XOR<FlujoUpdateManyMutationInput, FlujoUncheckedUpdateManyInput>
    /**
     * Filter which Flujos to update
     */
    where?: FlujoWhereInput
  }

  /**
   * Flujo upsert
   */
  export type FlujoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Flujo
     */
    select?: FlujoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInclude<ExtArgs> | null
    /**
     * The filter to search for the Flujo to update in case it exists.
     */
    where: FlujoWhereUniqueInput
    /**
     * In case the Flujo found by the `where` argument doesn't exist, create a new Flujo with this data.
     */
    create: XOR<FlujoCreateInput, FlujoUncheckedCreateInput>
    /**
     * In case the Flujo was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FlujoUpdateInput, FlujoUncheckedUpdateInput>
  }

  /**
   * Flujo delete
   */
  export type FlujoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Flujo
     */
    select?: FlujoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInclude<ExtArgs> | null
    /**
     * Filter which Flujo to delete.
     */
    where: FlujoWhereUniqueInput
  }

  /**
   * Flujo deleteMany
   */
  export type FlujoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Flujos to delete
     */
    where?: FlujoWhereInput
  }

  /**
   * Flujo.pasos
   */
  export type Flujo$pasosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoPaso
     */
    select?: FlujoPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoPasoInclude<ExtArgs> | null
    where?: FlujoPasoWhereInput
    orderBy?: FlujoPasoOrderByWithRelationInput | FlujoPasoOrderByWithRelationInput[]
    cursor?: FlujoPasoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FlujoPasoScalarFieldEnum | FlujoPasoScalarFieldEnum[]
  }

  /**
   * Flujo.instancias
   */
  export type Flujo$instanciasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstancia
     */
    select?: FlujoInstanciaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaInclude<ExtArgs> | null
    where?: FlujoInstanciaWhereInput
    orderBy?: FlujoInstanciaOrderByWithRelationInput | FlujoInstanciaOrderByWithRelationInput[]
    cursor?: FlujoInstanciaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FlujoInstanciaScalarFieldEnum | FlujoInstanciaScalarFieldEnum[]
  }

  /**
   * Flujo without action
   */
  export type FlujoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Flujo
     */
    select?: FlujoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInclude<ExtArgs> | null
  }


  /**
   * Model FlujoPaso
   */

  export type AggregateFlujoPaso = {
    _count: FlujoPasoCountAggregateOutputType | null
    _avg: FlujoPasoAvgAggregateOutputType | null
    _sum: FlujoPasoSumAggregateOutputType | null
    _min: FlujoPasoMinAggregateOutputType | null
    _max: FlujoPasoMaxAggregateOutputType | null
  }

  export type FlujoPasoAvgAggregateOutputType = {
    id: number | null
    flujo_id: number | null
    orden: number | null
  }

  export type FlujoPasoSumAggregateOutputType = {
    id: number | null
    flujo_id: number | null
    orden: number | null
  }

  export type FlujoPasoMinAggregateOutputType = {
    id: number | null
    flujo_id: number | null
    orden: number | null
    nombre: string | null
    descripcion: string | null
    responsable_rol: string | null
  }

  export type FlujoPasoMaxAggregateOutputType = {
    id: number | null
    flujo_id: number | null
    orden: number | null
    nombre: string | null
    descripcion: string | null
    responsable_rol: string | null
  }

  export type FlujoPasoCountAggregateOutputType = {
    id: number
    flujo_id: number
    orden: number
    nombre: number
    descripcion: number
    responsable_rol: number
    _all: number
  }


  export type FlujoPasoAvgAggregateInputType = {
    id?: true
    flujo_id?: true
    orden?: true
  }

  export type FlujoPasoSumAggregateInputType = {
    id?: true
    flujo_id?: true
    orden?: true
  }

  export type FlujoPasoMinAggregateInputType = {
    id?: true
    flujo_id?: true
    orden?: true
    nombre?: true
    descripcion?: true
    responsable_rol?: true
  }

  export type FlujoPasoMaxAggregateInputType = {
    id?: true
    flujo_id?: true
    orden?: true
    nombre?: true
    descripcion?: true
    responsable_rol?: true
  }

  export type FlujoPasoCountAggregateInputType = {
    id?: true
    flujo_id?: true
    orden?: true
    nombre?: true
    descripcion?: true
    responsable_rol?: true
    _all?: true
  }

  export type FlujoPasoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FlujoPaso to aggregate.
     */
    where?: FlujoPasoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FlujoPasos to fetch.
     */
    orderBy?: FlujoPasoOrderByWithRelationInput | FlujoPasoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FlujoPasoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FlujoPasos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FlujoPasos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FlujoPasos
    **/
    _count?: true | FlujoPasoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FlujoPasoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FlujoPasoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FlujoPasoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FlujoPasoMaxAggregateInputType
  }

  export type GetFlujoPasoAggregateType<T extends FlujoPasoAggregateArgs> = {
        [P in keyof T & keyof AggregateFlujoPaso]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFlujoPaso[P]>
      : GetScalarType<T[P], AggregateFlujoPaso[P]>
  }




  export type FlujoPasoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FlujoPasoWhereInput
    orderBy?: FlujoPasoOrderByWithAggregationInput | FlujoPasoOrderByWithAggregationInput[]
    by: FlujoPasoScalarFieldEnum[] | FlujoPasoScalarFieldEnum
    having?: FlujoPasoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FlujoPasoCountAggregateInputType | true
    _avg?: FlujoPasoAvgAggregateInputType
    _sum?: FlujoPasoSumAggregateInputType
    _min?: FlujoPasoMinAggregateInputType
    _max?: FlujoPasoMaxAggregateInputType
  }

  export type FlujoPasoGroupByOutputType = {
    id: number
    flujo_id: number
    orden: number
    nombre: string
    descripcion: string | null
    responsable_rol: string
    _count: FlujoPasoCountAggregateOutputType | null
    _avg: FlujoPasoAvgAggregateOutputType | null
    _sum: FlujoPasoSumAggregateOutputType | null
    _min: FlujoPasoMinAggregateOutputType | null
    _max: FlujoPasoMaxAggregateOutputType | null
  }

  type GetFlujoPasoGroupByPayload<T extends FlujoPasoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FlujoPasoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FlujoPasoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FlujoPasoGroupByOutputType[P]>
            : GetScalarType<T[P], FlujoPasoGroupByOutputType[P]>
        }
      >
    >


  export type FlujoPasoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    flujo_id?: boolean
    orden?: boolean
    nombre?: boolean
    descripcion?: boolean
    responsable_rol?: boolean
    flujo?: boolean | FlujoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["flujoPaso"]>

  export type FlujoPasoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    flujo_id?: boolean
    orden?: boolean
    nombre?: boolean
    descripcion?: boolean
    responsable_rol?: boolean
    flujo?: boolean | FlujoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["flujoPaso"]>

  export type FlujoPasoSelectScalar = {
    id?: boolean
    flujo_id?: boolean
    orden?: boolean
    nombre?: boolean
    descripcion?: boolean
    responsable_rol?: boolean
  }

  export type FlujoPasoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    flujo?: boolean | FlujoDefaultArgs<ExtArgs>
  }
  export type FlujoPasoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    flujo?: boolean | FlujoDefaultArgs<ExtArgs>
  }

  export type $FlujoPasoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FlujoPaso"
    objects: {
      flujo: Prisma.$FlujoPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      flujo_id: number
      orden: number
      nombre: string
      descripcion: string | null
      responsable_rol: string
    }, ExtArgs["result"]["flujoPaso"]>
    composites: {}
  }

  type FlujoPasoGetPayload<S extends boolean | null | undefined | FlujoPasoDefaultArgs> = $Result.GetResult<Prisma.$FlujoPasoPayload, S>

  type FlujoPasoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<FlujoPasoFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: FlujoPasoCountAggregateInputType | true
    }

  export interface FlujoPasoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FlujoPaso'], meta: { name: 'FlujoPaso' } }
    /**
     * Find zero or one FlujoPaso that matches the filter.
     * @param {FlujoPasoFindUniqueArgs} args - Arguments to find a FlujoPaso
     * @example
     * // Get one FlujoPaso
     * const flujoPaso = await prisma.flujoPaso.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FlujoPasoFindUniqueArgs>(args: SelectSubset<T, FlujoPasoFindUniqueArgs<ExtArgs>>): Prisma__FlujoPasoClient<$Result.GetResult<Prisma.$FlujoPasoPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one FlujoPaso that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {FlujoPasoFindUniqueOrThrowArgs} args - Arguments to find a FlujoPaso
     * @example
     * // Get one FlujoPaso
     * const flujoPaso = await prisma.flujoPaso.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FlujoPasoFindUniqueOrThrowArgs>(args: SelectSubset<T, FlujoPasoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FlujoPasoClient<$Result.GetResult<Prisma.$FlujoPasoPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first FlujoPaso that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoPasoFindFirstArgs} args - Arguments to find a FlujoPaso
     * @example
     * // Get one FlujoPaso
     * const flujoPaso = await prisma.flujoPaso.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FlujoPasoFindFirstArgs>(args?: SelectSubset<T, FlujoPasoFindFirstArgs<ExtArgs>>): Prisma__FlujoPasoClient<$Result.GetResult<Prisma.$FlujoPasoPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first FlujoPaso that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoPasoFindFirstOrThrowArgs} args - Arguments to find a FlujoPaso
     * @example
     * // Get one FlujoPaso
     * const flujoPaso = await prisma.flujoPaso.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FlujoPasoFindFirstOrThrowArgs>(args?: SelectSubset<T, FlujoPasoFindFirstOrThrowArgs<ExtArgs>>): Prisma__FlujoPasoClient<$Result.GetResult<Prisma.$FlujoPasoPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more FlujoPasos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoPasoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FlujoPasos
     * const flujoPasos = await prisma.flujoPaso.findMany()
     * 
     * // Get first 10 FlujoPasos
     * const flujoPasos = await prisma.flujoPaso.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const flujoPasoWithIdOnly = await prisma.flujoPaso.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FlujoPasoFindManyArgs>(args?: SelectSubset<T, FlujoPasoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FlujoPasoPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a FlujoPaso.
     * @param {FlujoPasoCreateArgs} args - Arguments to create a FlujoPaso.
     * @example
     * // Create one FlujoPaso
     * const FlujoPaso = await prisma.flujoPaso.create({
     *   data: {
     *     // ... data to create a FlujoPaso
     *   }
     * })
     * 
     */
    create<T extends FlujoPasoCreateArgs>(args: SelectSubset<T, FlujoPasoCreateArgs<ExtArgs>>): Prisma__FlujoPasoClient<$Result.GetResult<Prisma.$FlujoPasoPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many FlujoPasos.
     * @param {FlujoPasoCreateManyArgs} args - Arguments to create many FlujoPasos.
     * @example
     * // Create many FlujoPasos
     * const flujoPaso = await prisma.flujoPaso.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FlujoPasoCreateManyArgs>(args?: SelectSubset<T, FlujoPasoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FlujoPasos and returns the data saved in the database.
     * @param {FlujoPasoCreateManyAndReturnArgs} args - Arguments to create many FlujoPasos.
     * @example
     * // Create many FlujoPasos
     * const flujoPaso = await prisma.flujoPaso.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FlujoPasos and only return the `id`
     * const flujoPasoWithIdOnly = await prisma.flujoPaso.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FlujoPasoCreateManyAndReturnArgs>(args?: SelectSubset<T, FlujoPasoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FlujoPasoPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a FlujoPaso.
     * @param {FlujoPasoDeleteArgs} args - Arguments to delete one FlujoPaso.
     * @example
     * // Delete one FlujoPaso
     * const FlujoPaso = await prisma.flujoPaso.delete({
     *   where: {
     *     // ... filter to delete one FlujoPaso
     *   }
     * })
     * 
     */
    delete<T extends FlujoPasoDeleteArgs>(args: SelectSubset<T, FlujoPasoDeleteArgs<ExtArgs>>): Prisma__FlujoPasoClient<$Result.GetResult<Prisma.$FlujoPasoPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one FlujoPaso.
     * @param {FlujoPasoUpdateArgs} args - Arguments to update one FlujoPaso.
     * @example
     * // Update one FlujoPaso
     * const flujoPaso = await prisma.flujoPaso.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FlujoPasoUpdateArgs>(args: SelectSubset<T, FlujoPasoUpdateArgs<ExtArgs>>): Prisma__FlujoPasoClient<$Result.GetResult<Prisma.$FlujoPasoPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more FlujoPasos.
     * @param {FlujoPasoDeleteManyArgs} args - Arguments to filter FlujoPasos to delete.
     * @example
     * // Delete a few FlujoPasos
     * const { count } = await prisma.flujoPaso.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FlujoPasoDeleteManyArgs>(args?: SelectSubset<T, FlujoPasoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FlujoPasos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoPasoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FlujoPasos
     * const flujoPaso = await prisma.flujoPaso.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FlujoPasoUpdateManyArgs>(args: SelectSubset<T, FlujoPasoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one FlujoPaso.
     * @param {FlujoPasoUpsertArgs} args - Arguments to update or create a FlujoPaso.
     * @example
     * // Update or create a FlujoPaso
     * const flujoPaso = await prisma.flujoPaso.upsert({
     *   create: {
     *     // ... data to create a FlujoPaso
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FlujoPaso we want to update
     *   }
     * })
     */
    upsert<T extends FlujoPasoUpsertArgs>(args: SelectSubset<T, FlujoPasoUpsertArgs<ExtArgs>>): Prisma__FlujoPasoClient<$Result.GetResult<Prisma.$FlujoPasoPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of FlujoPasos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoPasoCountArgs} args - Arguments to filter FlujoPasos to count.
     * @example
     * // Count the number of FlujoPasos
     * const count = await prisma.flujoPaso.count({
     *   where: {
     *     // ... the filter for the FlujoPasos we want to count
     *   }
     * })
    **/
    count<T extends FlujoPasoCountArgs>(
      args?: Subset<T, FlujoPasoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FlujoPasoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FlujoPaso.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoPasoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FlujoPasoAggregateArgs>(args: Subset<T, FlujoPasoAggregateArgs>): Prisma.PrismaPromise<GetFlujoPasoAggregateType<T>>

    /**
     * Group by FlujoPaso.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoPasoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FlujoPasoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FlujoPasoGroupByArgs['orderBy'] }
        : { orderBy?: FlujoPasoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FlujoPasoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFlujoPasoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FlujoPaso model
   */
  readonly fields: FlujoPasoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FlujoPaso.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FlujoPasoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    flujo<T extends FlujoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FlujoDefaultArgs<ExtArgs>>): Prisma__FlujoClient<$Result.GetResult<Prisma.$FlujoPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FlujoPaso model
   */ 
  interface FlujoPasoFieldRefs {
    readonly id: FieldRef<"FlujoPaso", 'Int'>
    readonly flujo_id: FieldRef<"FlujoPaso", 'Int'>
    readonly orden: FieldRef<"FlujoPaso", 'Int'>
    readonly nombre: FieldRef<"FlujoPaso", 'String'>
    readonly descripcion: FieldRef<"FlujoPaso", 'String'>
    readonly responsable_rol: FieldRef<"FlujoPaso", 'String'>
  }
    

  // Custom InputTypes
  /**
   * FlujoPaso findUnique
   */
  export type FlujoPasoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoPaso
     */
    select?: FlujoPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoPasoInclude<ExtArgs> | null
    /**
     * Filter, which FlujoPaso to fetch.
     */
    where: FlujoPasoWhereUniqueInput
  }

  /**
   * FlujoPaso findUniqueOrThrow
   */
  export type FlujoPasoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoPaso
     */
    select?: FlujoPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoPasoInclude<ExtArgs> | null
    /**
     * Filter, which FlujoPaso to fetch.
     */
    where: FlujoPasoWhereUniqueInput
  }

  /**
   * FlujoPaso findFirst
   */
  export type FlujoPasoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoPaso
     */
    select?: FlujoPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoPasoInclude<ExtArgs> | null
    /**
     * Filter, which FlujoPaso to fetch.
     */
    where?: FlujoPasoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FlujoPasos to fetch.
     */
    orderBy?: FlujoPasoOrderByWithRelationInput | FlujoPasoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FlujoPasos.
     */
    cursor?: FlujoPasoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FlujoPasos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FlujoPasos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FlujoPasos.
     */
    distinct?: FlujoPasoScalarFieldEnum | FlujoPasoScalarFieldEnum[]
  }

  /**
   * FlujoPaso findFirstOrThrow
   */
  export type FlujoPasoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoPaso
     */
    select?: FlujoPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoPasoInclude<ExtArgs> | null
    /**
     * Filter, which FlujoPaso to fetch.
     */
    where?: FlujoPasoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FlujoPasos to fetch.
     */
    orderBy?: FlujoPasoOrderByWithRelationInput | FlujoPasoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FlujoPasos.
     */
    cursor?: FlujoPasoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FlujoPasos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FlujoPasos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FlujoPasos.
     */
    distinct?: FlujoPasoScalarFieldEnum | FlujoPasoScalarFieldEnum[]
  }

  /**
   * FlujoPaso findMany
   */
  export type FlujoPasoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoPaso
     */
    select?: FlujoPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoPasoInclude<ExtArgs> | null
    /**
     * Filter, which FlujoPasos to fetch.
     */
    where?: FlujoPasoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FlujoPasos to fetch.
     */
    orderBy?: FlujoPasoOrderByWithRelationInput | FlujoPasoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FlujoPasos.
     */
    cursor?: FlujoPasoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FlujoPasos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FlujoPasos.
     */
    skip?: number
    distinct?: FlujoPasoScalarFieldEnum | FlujoPasoScalarFieldEnum[]
  }

  /**
   * FlujoPaso create
   */
  export type FlujoPasoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoPaso
     */
    select?: FlujoPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoPasoInclude<ExtArgs> | null
    /**
     * The data needed to create a FlujoPaso.
     */
    data: XOR<FlujoPasoCreateInput, FlujoPasoUncheckedCreateInput>
  }

  /**
   * FlujoPaso createMany
   */
  export type FlujoPasoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FlujoPasos.
     */
    data: FlujoPasoCreateManyInput | FlujoPasoCreateManyInput[]
  }

  /**
   * FlujoPaso createManyAndReturn
   */
  export type FlujoPasoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoPaso
     */
    select?: FlujoPasoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many FlujoPasos.
     */
    data: FlujoPasoCreateManyInput | FlujoPasoCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoPasoIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FlujoPaso update
   */
  export type FlujoPasoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoPaso
     */
    select?: FlujoPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoPasoInclude<ExtArgs> | null
    /**
     * The data needed to update a FlujoPaso.
     */
    data: XOR<FlujoPasoUpdateInput, FlujoPasoUncheckedUpdateInput>
    /**
     * Choose, which FlujoPaso to update.
     */
    where: FlujoPasoWhereUniqueInput
  }

  /**
   * FlujoPaso updateMany
   */
  export type FlujoPasoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FlujoPasos.
     */
    data: XOR<FlujoPasoUpdateManyMutationInput, FlujoPasoUncheckedUpdateManyInput>
    /**
     * Filter which FlujoPasos to update
     */
    where?: FlujoPasoWhereInput
  }

  /**
   * FlujoPaso upsert
   */
  export type FlujoPasoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoPaso
     */
    select?: FlujoPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoPasoInclude<ExtArgs> | null
    /**
     * The filter to search for the FlujoPaso to update in case it exists.
     */
    where: FlujoPasoWhereUniqueInput
    /**
     * In case the FlujoPaso found by the `where` argument doesn't exist, create a new FlujoPaso with this data.
     */
    create: XOR<FlujoPasoCreateInput, FlujoPasoUncheckedCreateInput>
    /**
     * In case the FlujoPaso was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FlujoPasoUpdateInput, FlujoPasoUncheckedUpdateInput>
  }

  /**
   * FlujoPaso delete
   */
  export type FlujoPasoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoPaso
     */
    select?: FlujoPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoPasoInclude<ExtArgs> | null
    /**
     * Filter which FlujoPaso to delete.
     */
    where: FlujoPasoWhereUniqueInput
  }

  /**
   * FlujoPaso deleteMany
   */
  export type FlujoPasoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FlujoPasos to delete
     */
    where?: FlujoPasoWhereInput
  }

  /**
   * FlujoPaso without action
   */
  export type FlujoPasoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoPaso
     */
    select?: FlujoPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoPasoInclude<ExtArgs> | null
  }


  /**
   * Model FlujoInstancia
   */

  export type AggregateFlujoInstancia = {
    _count: FlujoInstanciaCountAggregateOutputType | null
    _avg: FlujoInstanciaAvgAggregateOutputType | null
    _sum: FlujoInstanciaSumAggregateOutputType | null
    _min: FlujoInstanciaMinAggregateOutputType | null
    _max: FlujoInstanciaMaxAggregateOutputType | null
  }

  export type FlujoInstanciaAvgAggregateOutputType = {
    id: number | null
    flujo_id: number | null
    empleado_id: number | null
    creado_por: number | null
  }

  export type FlujoInstanciaSumAggregateOutputType = {
    id: number | null
    flujo_id: number | null
    empleado_id: number | null
    creado_por: number | null
  }

  export type FlujoInstanciaMinAggregateOutputType = {
    id: number | null
    flujo_id: number | null
    nombre: string | null
    empleado_id: number | null
    estado: string | null
    creado_por: number | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type FlujoInstanciaMaxAggregateOutputType = {
    id: number | null
    flujo_id: number | null
    nombre: string | null
    empleado_id: number | null
    estado: string | null
    creado_por: number | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type FlujoInstanciaCountAggregateOutputType = {
    id: number
    flujo_id: number
    nombre: number
    empleado_id: number
    estado: number
    creado_por: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type FlujoInstanciaAvgAggregateInputType = {
    id?: true
    flujo_id?: true
    empleado_id?: true
    creado_por?: true
  }

  export type FlujoInstanciaSumAggregateInputType = {
    id?: true
    flujo_id?: true
    empleado_id?: true
    creado_por?: true
  }

  export type FlujoInstanciaMinAggregateInputType = {
    id?: true
    flujo_id?: true
    nombre?: true
    empleado_id?: true
    estado?: true
    creado_por?: true
    created_at?: true
    updated_at?: true
  }

  export type FlujoInstanciaMaxAggregateInputType = {
    id?: true
    flujo_id?: true
    nombre?: true
    empleado_id?: true
    estado?: true
    creado_por?: true
    created_at?: true
    updated_at?: true
  }

  export type FlujoInstanciaCountAggregateInputType = {
    id?: true
    flujo_id?: true
    nombre?: true
    empleado_id?: true
    estado?: true
    creado_por?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type FlujoInstanciaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FlujoInstancia to aggregate.
     */
    where?: FlujoInstanciaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FlujoInstancias to fetch.
     */
    orderBy?: FlujoInstanciaOrderByWithRelationInput | FlujoInstanciaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FlujoInstanciaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FlujoInstancias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FlujoInstancias.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FlujoInstancias
    **/
    _count?: true | FlujoInstanciaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FlujoInstanciaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FlujoInstanciaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FlujoInstanciaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FlujoInstanciaMaxAggregateInputType
  }

  export type GetFlujoInstanciaAggregateType<T extends FlujoInstanciaAggregateArgs> = {
        [P in keyof T & keyof AggregateFlujoInstancia]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFlujoInstancia[P]>
      : GetScalarType<T[P], AggregateFlujoInstancia[P]>
  }




  export type FlujoInstanciaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FlujoInstanciaWhereInput
    orderBy?: FlujoInstanciaOrderByWithAggregationInput | FlujoInstanciaOrderByWithAggregationInput[]
    by: FlujoInstanciaScalarFieldEnum[] | FlujoInstanciaScalarFieldEnum
    having?: FlujoInstanciaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FlujoInstanciaCountAggregateInputType | true
    _avg?: FlujoInstanciaAvgAggregateInputType
    _sum?: FlujoInstanciaSumAggregateInputType
    _min?: FlujoInstanciaMinAggregateInputType
    _max?: FlujoInstanciaMaxAggregateInputType
  }

  export type FlujoInstanciaGroupByOutputType = {
    id: number
    flujo_id: number
    nombre: string
    empleado_id: number | null
    estado: string
    creado_por: number
    created_at: Date
    updated_at: Date
    _count: FlujoInstanciaCountAggregateOutputType | null
    _avg: FlujoInstanciaAvgAggregateOutputType | null
    _sum: FlujoInstanciaSumAggregateOutputType | null
    _min: FlujoInstanciaMinAggregateOutputType | null
    _max: FlujoInstanciaMaxAggregateOutputType | null
  }

  type GetFlujoInstanciaGroupByPayload<T extends FlujoInstanciaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FlujoInstanciaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FlujoInstanciaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FlujoInstanciaGroupByOutputType[P]>
            : GetScalarType<T[P], FlujoInstanciaGroupByOutputType[P]>
        }
      >
    >


  export type FlujoInstanciaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    flujo_id?: boolean
    nombre?: boolean
    empleado_id?: boolean
    estado?: boolean
    creado_por?: boolean
    created_at?: boolean
    updated_at?: boolean
    flujo?: boolean | FlujoDefaultArgs<ExtArgs>
    pasos?: boolean | FlujoInstancia$pasosArgs<ExtArgs>
    _count?: boolean | FlujoInstanciaCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["flujoInstancia"]>

  export type FlujoInstanciaSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    flujo_id?: boolean
    nombre?: boolean
    empleado_id?: boolean
    estado?: boolean
    creado_por?: boolean
    created_at?: boolean
    updated_at?: boolean
    flujo?: boolean | FlujoDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["flujoInstancia"]>

  export type FlujoInstanciaSelectScalar = {
    id?: boolean
    flujo_id?: boolean
    nombre?: boolean
    empleado_id?: boolean
    estado?: boolean
    creado_por?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type FlujoInstanciaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    flujo?: boolean | FlujoDefaultArgs<ExtArgs>
    pasos?: boolean | FlujoInstancia$pasosArgs<ExtArgs>
    _count?: boolean | FlujoInstanciaCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type FlujoInstanciaIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    flujo?: boolean | FlujoDefaultArgs<ExtArgs>
  }

  export type $FlujoInstanciaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FlujoInstancia"
    objects: {
      flujo: Prisma.$FlujoPayload<ExtArgs>
      pasos: Prisma.$FlujoInstanciaPasoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      flujo_id: number
      nombre: string
      empleado_id: number | null
      estado: string
      creado_por: number
      created_at: Date
      updated_at: Date
    }, ExtArgs["result"]["flujoInstancia"]>
    composites: {}
  }

  type FlujoInstanciaGetPayload<S extends boolean | null | undefined | FlujoInstanciaDefaultArgs> = $Result.GetResult<Prisma.$FlujoInstanciaPayload, S>

  type FlujoInstanciaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<FlujoInstanciaFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: FlujoInstanciaCountAggregateInputType | true
    }

  export interface FlujoInstanciaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FlujoInstancia'], meta: { name: 'FlujoInstancia' } }
    /**
     * Find zero or one FlujoInstancia that matches the filter.
     * @param {FlujoInstanciaFindUniqueArgs} args - Arguments to find a FlujoInstancia
     * @example
     * // Get one FlujoInstancia
     * const flujoInstancia = await prisma.flujoInstancia.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FlujoInstanciaFindUniqueArgs>(args: SelectSubset<T, FlujoInstanciaFindUniqueArgs<ExtArgs>>): Prisma__FlujoInstanciaClient<$Result.GetResult<Prisma.$FlujoInstanciaPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one FlujoInstancia that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {FlujoInstanciaFindUniqueOrThrowArgs} args - Arguments to find a FlujoInstancia
     * @example
     * // Get one FlujoInstancia
     * const flujoInstancia = await prisma.flujoInstancia.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FlujoInstanciaFindUniqueOrThrowArgs>(args: SelectSubset<T, FlujoInstanciaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FlujoInstanciaClient<$Result.GetResult<Prisma.$FlujoInstanciaPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first FlujoInstancia that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoInstanciaFindFirstArgs} args - Arguments to find a FlujoInstancia
     * @example
     * // Get one FlujoInstancia
     * const flujoInstancia = await prisma.flujoInstancia.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FlujoInstanciaFindFirstArgs>(args?: SelectSubset<T, FlujoInstanciaFindFirstArgs<ExtArgs>>): Prisma__FlujoInstanciaClient<$Result.GetResult<Prisma.$FlujoInstanciaPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first FlujoInstancia that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoInstanciaFindFirstOrThrowArgs} args - Arguments to find a FlujoInstancia
     * @example
     * // Get one FlujoInstancia
     * const flujoInstancia = await prisma.flujoInstancia.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FlujoInstanciaFindFirstOrThrowArgs>(args?: SelectSubset<T, FlujoInstanciaFindFirstOrThrowArgs<ExtArgs>>): Prisma__FlujoInstanciaClient<$Result.GetResult<Prisma.$FlujoInstanciaPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more FlujoInstancias that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoInstanciaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FlujoInstancias
     * const flujoInstancias = await prisma.flujoInstancia.findMany()
     * 
     * // Get first 10 FlujoInstancias
     * const flujoInstancias = await prisma.flujoInstancia.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const flujoInstanciaWithIdOnly = await prisma.flujoInstancia.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FlujoInstanciaFindManyArgs>(args?: SelectSubset<T, FlujoInstanciaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FlujoInstanciaPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a FlujoInstancia.
     * @param {FlujoInstanciaCreateArgs} args - Arguments to create a FlujoInstancia.
     * @example
     * // Create one FlujoInstancia
     * const FlujoInstancia = await prisma.flujoInstancia.create({
     *   data: {
     *     // ... data to create a FlujoInstancia
     *   }
     * })
     * 
     */
    create<T extends FlujoInstanciaCreateArgs>(args: SelectSubset<T, FlujoInstanciaCreateArgs<ExtArgs>>): Prisma__FlujoInstanciaClient<$Result.GetResult<Prisma.$FlujoInstanciaPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many FlujoInstancias.
     * @param {FlujoInstanciaCreateManyArgs} args - Arguments to create many FlujoInstancias.
     * @example
     * // Create many FlujoInstancias
     * const flujoInstancia = await prisma.flujoInstancia.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FlujoInstanciaCreateManyArgs>(args?: SelectSubset<T, FlujoInstanciaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FlujoInstancias and returns the data saved in the database.
     * @param {FlujoInstanciaCreateManyAndReturnArgs} args - Arguments to create many FlujoInstancias.
     * @example
     * // Create many FlujoInstancias
     * const flujoInstancia = await prisma.flujoInstancia.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FlujoInstancias and only return the `id`
     * const flujoInstanciaWithIdOnly = await prisma.flujoInstancia.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FlujoInstanciaCreateManyAndReturnArgs>(args?: SelectSubset<T, FlujoInstanciaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FlujoInstanciaPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a FlujoInstancia.
     * @param {FlujoInstanciaDeleteArgs} args - Arguments to delete one FlujoInstancia.
     * @example
     * // Delete one FlujoInstancia
     * const FlujoInstancia = await prisma.flujoInstancia.delete({
     *   where: {
     *     // ... filter to delete one FlujoInstancia
     *   }
     * })
     * 
     */
    delete<T extends FlujoInstanciaDeleteArgs>(args: SelectSubset<T, FlujoInstanciaDeleteArgs<ExtArgs>>): Prisma__FlujoInstanciaClient<$Result.GetResult<Prisma.$FlujoInstanciaPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one FlujoInstancia.
     * @param {FlujoInstanciaUpdateArgs} args - Arguments to update one FlujoInstancia.
     * @example
     * // Update one FlujoInstancia
     * const flujoInstancia = await prisma.flujoInstancia.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FlujoInstanciaUpdateArgs>(args: SelectSubset<T, FlujoInstanciaUpdateArgs<ExtArgs>>): Prisma__FlujoInstanciaClient<$Result.GetResult<Prisma.$FlujoInstanciaPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more FlujoInstancias.
     * @param {FlujoInstanciaDeleteManyArgs} args - Arguments to filter FlujoInstancias to delete.
     * @example
     * // Delete a few FlujoInstancias
     * const { count } = await prisma.flujoInstancia.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FlujoInstanciaDeleteManyArgs>(args?: SelectSubset<T, FlujoInstanciaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FlujoInstancias.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoInstanciaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FlujoInstancias
     * const flujoInstancia = await prisma.flujoInstancia.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FlujoInstanciaUpdateManyArgs>(args: SelectSubset<T, FlujoInstanciaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one FlujoInstancia.
     * @param {FlujoInstanciaUpsertArgs} args - Arguments to update or create a FlujoInstancia.
     * @example
     * // Update or create a FlujoInstancia
     * const flujoInstancia = await prisma.flujoInstancia.upsert({
     *   create: {
     *     // ... data to create a FlujoInstancia
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FlujoInstancia we want to update
     *   }
     * })
     */
    upsert<T extends FlujoInstanciaUpsertArgs>(args: SelectSubset<T, FlujoInstanciaUpsertArgs<ExtArgs>>): Prisma__FlujoInstanciaClient<$Result.GetResult<Prisma.$FlujoInstanciaPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of FlujoInstancias.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoInstanciaCountArgs} args - Arguments to filter FlujoInstancias to count.
     * @example
     * // Count the number of FlujoInstancias
     * const count = await prisma.flujoInstancia.count({
     *   where: {
     *     // ... the filter for the FlujoInstancias we want to count
     *   }
     * })
    **/
    count<T extends FlujoInstanciaCountArgs>(
      args?: Subset<T, FlujoInstanciaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FlujoInstanciaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FlujoInstancia.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoInstanciaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FlujoInstanciaAggregateArgs>(args: Subset<T, FlujoInstanciaAggregateArgs>): Prisma.PrismaPromise<GetFlujoInstanciaAggregateType<T>>

    /**
     * Group by FlujoInstancia.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoInstanciaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FlujoInstanciaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FlujoInstanciaGroupByArgs['orderBy'] }
        : { orderBy?: FlujoInstanciaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FlujoInstanciaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFlujoInstanciaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FlujoInstancia model
   */
  readonly fields: FlujoInstanciaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FlujoInstancia.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FlujoInstanciaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    flujo<T extends FlujoDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FlujoDefaultArgs<ExtArgs>>): Prisma__FlujoClient<$Result.GetResult<Prisma.$FlujoPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    pasos<T extends FlujoInstancia$pasosArgs<ExtArgs> = {}>(args?: Subset<T, FlujoInstancia$pasosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FlujoInstanciaPasoPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FlujoInstancia model
   */ 
  interface FlujoInstanciaFieldRefs {
    readonly id: FieldRef<"FlujoInstancia", 'Int'>
    readonly flujo_id: FieldRef<"FlujoInstancia", 'Int'>
    readonly nombre: FieldRef<"FlujoInstancia", 'String'>
    readonly empleado_id: FieldRef<"FlujoInstancia", 'Int'>
    readonly estado: FieldRef<"FlujoInstancia", 'String'>
    readonly creado_por: FieldRef<"FlujoInstancia", 'Int'>
    readonly created_at: FieldRef<"FlujoInstancia", 'DateTime'>
    readonly updated_at: FieldRef<"FlujoInstancia", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * FlujoInstancia findUnique
   */
  export type FlujoInstanciaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstancia
     */
    select?: FlujoInstanciaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaInclude<ExtArgs> | null
    /**
     * Filter, which FlujoInstancia to fetch.
     */
    where: FlujoInstanciaWhereUniqueInput
  }

  /**
   * FlujoInstancia findUniqueOrThrow
   */
  export type FlujoInstanciaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstancia
     */
    select?: FlujoInstanciaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaInclude<ExtArgs> | null
    /**
     * Filter, which FlujoInstancia to fetch.
     */
    where: FlujoInstanciaWhereUniqueInput
  }

  /**
   * FlujoInstancia findFirst
   */
  export type FlujoInstanciaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstancia
     */
    select?: FlujoInstanciaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaInclude<ExtArgs> | null
    /**
     * Filter, which FlujoInstancia to fetch.
     */
    where?: FlujoInstanciaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FlujoInstancias to fetch.
     */
    orderBy?: FlujoInstanciaOrderByWithRelationInput | FlujoInstanciaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FlujoInstancias.
     */
    cursor?: FlujoInstanciaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FlujoInstancias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FlujoInstancias.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FlujoInstancias.
     */
    distinct?: FlujoInstanciaScalarFieldEnum | FlujoInstanciaScalarFieldEnum[]
  }

  /**
   * FlujoInstancia findFirstOrThrow
   */
  export type FlujoInstanciaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstancia
     */
    select?: FlujoInstanciaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaInclude<ExtArgs> | null
    /**
     * Filter, which FlujoInstancia to fetch.
     */
    where?: FlujoInstanciaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FlujoInstancias to fetch.
     */
    orderBy?: FlujoInstanciaOrderByWithRelationInput | FlujoInstanciaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FlujoInstancias.
     */
    cursor?: FlujoInstanciaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FlujoInstancias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FlujoInstancias.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FlujoInstancias.
     */
    distinct?: FlujoInstanciaScalarFieldEnum | FlujoInstanciaScalarFieldEnum[]
  }

  /**
   * FlujoInstancia findMany
   */
  export type FlujoInstanciaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstancia
     */
    select?: FlujoInstanciaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaInclude<ExtArgs> | null
    /**
     * Filter, which FlujoInstancias to fetch.
     */
    where?: FlujoInstanciaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FlujoInstancias to fetch.
     */
    orderBy?: FlujoInstanciaOrderByWithRelationInput | FlujoInstanciaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FlujoInstancias.
     */
    cursor?: FlujoInstanciaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FlujoInstancias from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FlujoInstancias.
     */
    skip?: number
    distinct?: FlujoInstanciaScalarFieldEnum | FlujoInstanciaScalarFieldEnum[]
  }

  /**
   * FlujoInstancia create
   */
  export type FlujoInstanciaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstancia
     */
    select?: FlujoInstanciaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaInclude<ExtArgs> | null
    /**
     * The data needed to create a FlujoInstancia.
     */
    data: XOR<FlujoInstanciaCreateInput, FlujoInstanciaUncheckedCreateInput>
  }

  /**
   * FlujoInstancia createMany
   */
  export type FlujoInstanciaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FlujoInstancias.
     */
    data: FlujoInstanciaCreateManyInput | FlujoInstanciaCreateManyInput[]
  }

  /**
   * FlujoInstancia createManyAndReturn
   */
  export type FlujoInstanciaCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstancia
     */
    select?: FlujoInstanciaSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many FlujoInstancias.
     */
    data: FlujoInstanciaCreateManyInput | FlujoInstanciaCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FlujoInstancia update
   */
  export type FlujoInstanciaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstancia
     */
    select?: FlujoInstanciaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaInclude<ExtArgs> | null
    /**
     * The data needed to update a FlujoInstancia.
     */
    data: XOR<FlujoInstanciaUpdateInput, FlujoInstanciaUncheckedUpdateInput>
    /**
     * Choose, which FlujoInstancia to update.
     */
    where: FlujoInstanciaWhereUniqueInput
  }

  /**
   * FlujoInstancia updateMany
   */
  export type FlujoInstanciaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FlujoInstancias.
     */
    data: XOR<FlujoInstanciaUpdateManyMutationInput, FlujoInstanciaUncheckedUpdateManyInput>
    /**
     * Filter which FlujoInstancias to update
     */
    where?: FlujoInstanciaWhereInput
  }

  /**
   * FlujoInstancia upsert
   */
  export type FlujoInstanciaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstancia
     */
    select?: FlujoInstanciaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaInclude<ExtArgs> | null
    /**
     * The filter to search for the FlujoInstancia to update in case it exists.
     */
    where: FlujoInstanciaWhereUniqueInput
    /**
     * In case the FlujoInstancia found by the `where` argument doesn't exist, create a new FlujoInstancia with this data.
     */
    create: XOR<FlujoInstanciaCreateInput, FlujoInstanciaUncheckedCreateInput>
    /**
     * In case the FlujoInstancia was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FlujoInstanciaUpdateInput, FlujoInstanciaUncheckedUpdateInput>
  }

  /**
   * FlujoInstancia delete
   */
  export type FlujoInstanciaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstancia
     */
    select?: FlujoInstanciaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaInclude<ExtArgs> | null
    /**
     * Filter which FlujoInstancia to delete.
     */
    where: FlujoInstanciaWhereUniqueInput
  }

  /**
   * FlujoInstancia deleteMany
   */
  export type FlujoInstanciaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FlujoInstancias to delete
     */
    where?: FlujoInstanciaWhereInput
  }

  /**
   * FlujoInstancia.pasos
   */
  export type FlujoInstancia$pasosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstanciaPaso
     */
    select?: FlujoInstanciaPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaPasoInclude<ExtArgs> | null
    where?: FlujoInstanciaPasoWhereInput
    orderBy?: FlujoInstanciaPasoOrderByWithRelationInput | FlujoInstanciaPasoOrderByWithRelationInput[]
    cursor?: FlujoInstanciaPasoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FlujoInstanciaPasoScalarFieldEnum | FlujoInstanciaPasoScalarFieldEnum[]
  }

  /**
   * FlujoInstancia without action
   */
  export type FlujoInstanciaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstancia
     */
    select?: FlujoInstanciaSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaInclude<ExtArgs> | null
  }


  /**
   * Model FlujoInstanciaPaso
   */

  export type AggregateFlujoInstanciaPaso = {
    _count: FlujoInstanciaPasoCountAggregateOutputType | null
    _avg: FlujoInstanciaPasoAvgAggregateOutputType | null
    _sum: FlujoInstanciaPasoSumAggregateOutputType | null
    _min: FlujoInstanciaPasoMinAggregateOutputType | null
    _max: FlujoInstanciaPasoMaxAggregateOutputType | null
  }

  export type FlujoInstanciaPasoAvgAggregateOutputType = {
    id: number | null
    instancia_id: number | null
    orden: number | null
    completado_por: number | null
  }

  export type FlujoInstanciaPasoSumAggregateOutputType = {
    id: number | null
    instancia_id: number | null
    orden: number | null
    completado_por: number | null
  }

  export type FlujoInstanciaPasoMinAggregateOutputType = {
    id: number | null
    instancia_id: number | null
    orden: number | null
    nombre: string | null
    descripcion: string | null
    estado: string | null
    completado_por: number | null
    completado_at: Date | null
    notas: string | null
  }

  export type FlujoInstanciaPasoMaxAggregateOutputType = {
    id: number | null
    instancia_id: number | null
    orden: number | null
    nombre: string | null
    descripcion: string | null
    estado: string | null
    completado_por: number | null
    completado_at: Date | null
    notas: string | null
  }

  export type FlujoInstanciaPasoCountAggregateOutputType = {
    id: number
    instancia_id: number
    orden: number
    nombre: number
    descripcion: number
    estado: number
    completado_por: number
    completado_at: number
    notas: number
    _all: number
  }


  export type FlujoInstanciaPasoAvgAggregateInputType = {
    id?: true
    instancia_id?: true
    orden?: true
    completado_por?: true
  }

  export type FlujoInstanciaPasoSumAggregateInputType = {
    id?: true
    instancia_id?: true
    orden?: true
    completado_por?: true
  }

  export type FlujoInstanciaPasoMinAggregateInputType = {
    id?: true
    instancia_id?: true
    orden?: true
    nombre?: true
    descripcion?: true
    estado?: true
    completado_por?: true
    completado_at?: true
    notas?: true
  }

  export type FlujoInstanciaPasoMaxAggregateInputType = {
    id?: true
    instancia_id?: true
    orden?: true
    nombre?: true
    descripcion?: true
    estado?: true
    completado_por?: true
    completado_at?: true
    notas?: true
  }

  export type FlujoInstanciaPasoCountAggregateInputType = {
    id?: true
    instancia_id?: true
    orden?: true
    nombre?: true
    descripcion?: true
    estado?: true
    completado_por?: true
    completado_at?: true
    notas?: true
    _all?: true
  }

  export type FlujoInstanciaPasoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FlujoInstanciaPaso to aggregate.
     */
    where?: FlujoInstanciaPasoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FlujoInstanciaPasos to fetch.
     */
    orderBy?: FlujoInstanciaPasoOrderByWithRelationInput | FlujoInstanciaPasoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FlujoInstanciaPasoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FlujoInstanciaPasos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FlujoInstanciaPasos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FlujoInstanciaPasos
    **/
    _count?: true | FlujoInstanciaPasoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FlujoInstanciaPasoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FlujoInstanciaPasoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FlujoInstanciaPasoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FlujoInstanciaPasoMaxAggregateInputType
  }

  export type GetFlujoInstanciaPasoAggregateType<T extends FlujoInstanciaPasoAggregateArgs> = {
        [P in keyof T & keyof AggregateFlujoInstanciaPaso]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFlujoInstanciaPaso[P]>
      : GetScalarType<T[P], AggregateFlujoInstanciaPaso[P]>
  }




  export type FlujoInstanciaPasoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FlujoInstanciaPasoWhereInput
    orderBy?: FlujoInstanciaPasoOrderByWithAggregationInput | FlujoInstanciaPasoOrderByWithAggregationInput[]
    by: FlujoInstanciaPasoScalarFieldEnum[] | FlujoInstanciaPasoScalarFieldEnum
    having?: FlujoInstanciaPasoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FlujoInstanciaPasoCountAggregateInputType | true
    _avg?: FlujoInstanciaPasoAvgAggregateInputType
    _sum?: FlujoInstanciaPasoSumAggregateInputType
    _min?: FlujoInstanciaPasoMinAggregateInputType
    _max?: FlujoInstanciaPasoMaxAggregateInputType
  }

  export type FlujoInstanciaPasoGroupByOutputType = {
    id: number
    instancia_id: number
    orden: number
    nombre: string
    descripcion: string | null
    estado: string
    completado_por: number | null
    completado_at: Date | null
    notas: string | null
    _count: FlujoInstanciaPasoCountAggregateOutputType | null
    _avg: FlujoInstanciaPasoAvgAggregateOutputType | null
    _sum: FlujoInstanciaPasoSumAggregateOutputType | null
    _min: FlujoInstanciaPasoMinAggregateOutputType | null
    _max: FlujoInstanciaPasoMaxAggregateOutputType | null
  }

  type GetFlujoInstanciaPasoGroupByPayload<T extends FlujoInstanciaPasoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FlujoInstanciaPasoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FlujoInstanciaPasoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FlujoInstanciaPasoGroupByOutputType[P]>
            : GetScalarType<T[P], FlujoInstanciaPasoGroupByOutputType[P]>
        }
      >
    >


  export type FlujoInstanciaPasoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    instancia_id?: boolean
    orden?: boolean
    nombre?: boolean
    descripcion?: boolean
    estado?: boolean
    completado_por?: boolean
    completado_at?: boolean
    notas?: boolean
    instancia?: boolean | FlujoInstanciaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["flujoInstanciaPaso"]>

  export type FlujoInstanciaPasoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    instancia_id?: boolean
    orden?: boolean
    nombre?: boolean
    descripcion?: boolean
    estado?: boolean
    completado_por?: boolean
    completado_at?: boolean
    notas?: boolean
    instancia?: boolean | FlujoInstanciaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["flujoInstanciaPaso"]>

  export type FlujoInstanciaPasoSelectScalar = {
    id?: boolean
    instancia_id?: boolean
    orden?: boolean
    nombre?: boolean
    descripcion?: boolean
    estado?: boolean
    completado_por?: boolean
    completado_at?: boolean
    notas?: boolean
  }

  export type FlujoInstanciaPasoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instancia?: boolean | FlujoInstanciaDefaultArgs<ExtArgs>
  }
  export type FlujoInstanciaPasoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    instancia?: boolean | FlujoInstanciaDefaultArgs<ExtArgs>
  }

  export type $FlujoInstanciaPasoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FlujoInstanciaPaso"
    objects: {
      instancia: Prisma.$FlujoInstanciaPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      instancia_id: number
      orden: number
      nombre: string
      descripcion: string | null
      estado: string
      completado_por: number | null
      completado_at: Date | null
      notas: string | null
    }, ExtArgs["result"]["flujoInstanciaPaso"]>
    composites: {}
  }

  type FlujoInstanciaPasoGetPayload<S extends boolean | null | undefined | FlujoInstanciaPasoDefaultArgs> = $Result.GetResult<Prisma.$FlujoInstanciaPasoPayload, S>

  type FlujoInstanciaPasoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<FlujoInstanciaPasoFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: FlujoInstanciaPasoCountAggregateInputType | true
    }

  export interface FlujoInstanciaPasoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FlujoInstanciaPaso'], meta: { name: 'FlujoInstanciaPaso' } }
    /**
     * Find zero or one FlujoInstanciaPaso that matches the filter.
     * @param {FlujoInstanciaPasoFindUniqueArgs} args - Arguments to find a FlujoInstanciaPaso
     * @example
     * // Get one FlujoInstanciaPaso
     * const flujoInstanciaPaso = await prisma.flujoInstanciaPaso.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FlujoInstanciaPasoFindUniqueArgs>(args: SelectSubset<T, FlujoInstanciaPasoFindUniqueArgs<ExtArgs>>): Prisma__FlujoInstanciaPasoClient<$Result.GetResult<Prisma.$FlujoInstanciaPasoPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one FlujoInstanciaPaso that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {FlujoInstanciaPasoFindUniqueOrThrowArgs} args - Arguments to find a FlujoInstanciaPaso
     * @example
     * // Get one FlujoInstanciaPaso
     * const flujoInstanciaPaso = await prisma.flujoInstanciaPaso.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FlujoInstanciaPasoFindUniqueOrThrowArgs>(args: SelectSubset<T, FlujoInstanciaPasoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FlujoInstanciaPasoClient<$Result.GetResult<Prisma.$FlujoInstanciaPasoPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first FlujoInstanciaPaso that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoInstanciaPasoFindFirstArgs} args - Arguments to find a FlujoInstanciaPaso
     * @example
     * // Get one FlujoInstanciaPaso
     * const flujoInstanciaPaso = await prisma.flujoInstanciaPaso.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FlujoInstanciaPasoFindFirstArgs>(args?: SelectSubset<T, FlujoInstanciaPasoFindFirstArgs<ExtArgs>>): Prisma__FlujoInstanciaPasoClient<$Result.GetResult<Prisma.$FlujoInstanciaPasoPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first FlujoInstanciaPaso that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoInstanciaPasoFindFirstOrThrowArgs} args - Arguments to find a FlujoInstanciaPaso
     * @example
     * // Get one FlujoInstanciaPaso
     * const flujoInstanciaPaso = await prisma.flujoInstanciaPaso.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FlujoInstanciaPasoFindFirstOrThrowArgs>(args?: SelectSubset<T, FlujoInstanciaPasoFindFirstOrThrowArgs<ExtArgs>>): Prisma__FlujoInstanciaPasoClient<$Result.GetResult<Prisma.$FlujoInstanciaPasoPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more FlujoInstanciaPasos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoInstanciaPasoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FlujoInstanciaPasos
     * const flujoInstanciaPasos = await prisma.flujoInstanciaPaso.findMany()
     * 
     * // Get first 10 FlujoInstanciaPasos
     * const flujoInstanciaPasos = await prisma.flujoInstanciaPaso.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const flujoInstanciaPasoWithIdOnly = await prisma.flujoInstanciaPaso.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FlujoInstanciaPasoFindManyArgs>(args?: SelectSubset<T, FlujoInstanciaPasoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FlujoInstanciaPasoPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a FlujoInstanciaPaso.
     * @param {FlujoInstanciaPasoCreateArgs} args - Arguments to create a FlujoInstanciaPaso.
     * @example
     * // Create one FlujoInstanciaPaso
     * const FlujoInstanciaPaso = await prisma.flujoInstanciaPaso.create({
     *   data: {
     *     // ... data to create a FlujoInstanciaPaso
     *   }
     * })
     * 
     */
    create<T extends FlujoInstanciaPasoCreateArgs>(args: SelectSubset<T, FlujoInstanciaPasoCreateArgs<ExtArgs>>): Prisma__FlujoInstanciaPasoClient<$Result.GetResult<Prisma.$FlujoInstanciaPasoPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many FlujoInstanciaPasos.
     * @param {FlujoInstanciaPasoCreateManyArgs} args - Arguments to create many FlujoInstanciaPasos.
     * @example
     * // Create many FlujoInstanciaPasos
     * const flujoInstanciaPaso = await prisma.flujoInstanciaPaso.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FlujoInstanciaPasoCreateManyArgs>(args?: SelectSubset<T, FlujoInstanciaPasoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FlujoInstanciaPasos and returns the data saved in the database.
     * @param {FlujoInstanciaPasoCreateManyAndReturnArgs} args - Arguments to create many FlujoInstanciaPasos.
     * @example
     * // Create many FlujoInstanciaPasos
     * const flujoInstanciaPaso = await prisma.flujoInstanciaPaso.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FlujoInstanciaPasos and only return the `id`
     * const flujoInstanciaPasoWithIdOnly = await prisma.flujoInstanciaPaso.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FlujoInstanciaPasoCreateManyAndReturnArgs>(args?: SelectSubset<T, FlujoInstanciaPasoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FlujoInstanciaPasoPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a FlujoInstanciaPaso.
     * @param {FlujoInstanciaPasoDeleteArgs} args - Arguments to delete one FlujoInstanciaPaso.
     * @example
     * // Delete one FlujoInstanciaPaso
     * const FlujoInstanciaPaso = await prisma.flujoInstanciaPaso.delete({
     *   where: {
     *     // ... filter to delete one FlujoInstanciaPaso
     *   }
     * })
     * 
     */
    delete<T extends FlujoInstanciaPasoDeleteArgs>(args: SelectSubset<T, FlujoInstanciaPasoDeleteArgs<ExtArgs>>): Prisma__FlujoInstanciaPasoClient<$Result.GetResult<Prisma.$FlujoInstanciaPasoPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one FlujoInstanciaPaso.
     * @param {FlujoInstanciaPasoUpdateArgs} args - Arguments to update one FlujoInstanciaPaso.
     * @example
     * // Update one FlujoInstanciaPaso
     * const flujoInstanciaPaso = await prisma.flujoInstanciaPaso.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FlujoInstanciaPasoUpdateArgs>(args: SelectSubset<T, FlujoInstanciaPasoUpdateArgs<ExtArgs>>): Prisma__FlujoInstanciaPasoClient<$Result.GetResult<Prisma.$FlujoInstanciaPasoPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more FlujoInstanciaPasos.
     * @param {FlujoInstanciaPasoDeleteManyArgs} args - Arguments to filter FlujoInstanciaPasos to delete.
     * @example
     * // Delete a few FlujoInstanciaPasos
     * const { count } = await prisma.flujoInstanciaPaso.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FlujoInstanciaPasoDeleteManyArgs>(args?: SelectSubset<T, FlujoInstanciaPasoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FlujoInstanciaPasos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoInstanciaPasoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FlujoInstanciaPasos
     * const flujoInstanciaPaso = await prisma.flujoInstanciaPaso.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FlujoInstanciaPasoUpdateManyArgs>(args: SelectSubset<T, FlujoInstanciaPasoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one FlujoInstanciaPaso.
     * @param {FlujoInstanciaPasoUpsertArgs} args - Arguments to update or create a FlujoInstanciaPaso.
     * @example
     * // Update or create a FlujoInstanciaPaso
     * const flujoInstanciaPaso = await prisma.flujoInstanciaPaso.upsert({
     *   create: {
     *     // ... data to create a FlujoInstanciaPaso
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FlujoInstanciaPaso we want to update
     *   }
     * })
     */
    upsert<T extends FlujoInstanciaPasoUpsertArgs>(args: SelectSubset<T, FlujoInstanciaPasoUpsertArgs<ExtArgs>>): Prisma__FlujoInstanciaPasoClient<$Result.GetResult<Prisma.$FlujoInstanciaPasoPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of FlujoInstanciaPasos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoInstanciaPasoCountArgs} args - Arguments to filter FlujoInstanciaPasos to count.
     * @example
     * // Count the number of FlujoInstanciaPasos
     * const count = await prisma.flujoInstanciaPaso.count({
     *   where: {
     *     // ... the filter for the FlujoInstanciaPasos we want to count
     *   }
     * })
    **/
    count<T extends FlujoInstanciaPasoCountArgs>(
      args?: Subset<T, FlujoInstanciaPasoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FlujoInstanciaPasoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FlujoInstanciaPaso.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoInstanciaPasoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FlujoInstanciaPasoAggregateArgs>(args: Subset<T, FlujoInstanciaPasoAggregateArgs>): Prisma.PrismaPromise<GetFlujoInstanciaPasoAggregateType<T>>

    /**
     * Group by FlujoInstanciaPaso.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FlujoInstanciaPasoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FlujoInstanciaPasoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FlujoInstanciaPasoGroupByArgs['orderBy'] }
        : { orderBy?: FlujoInstanciaPasoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FlujoInstanciaPasoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFlujoInstanciaPasoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FlujoInstanciaPaso model
   */
  readonly fields: FlujoInstanciaPasoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FlujoInstanciaPaso.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FlujoInstanciaPasoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    instancia<T extends FlujoInstanciaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, FlujoInstanciaDefaultArgs<ExtArgs>>): Prisma__FlujoInstanciaClient<$Result.GetResult<Prisma.$FlujoInstanciaPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FlujoInstanciaPaso model
   */ 
  interface FlujoInstanciaPasoFieldRefs {
    readonly id: FieldRef<"FlujoInstanciaPaso", 'Int'>
    readonly instancia_id: FieldRef<"FlujoInstanciaPaso", 'Int'>
    readonly orden: FieldRef<"FlujoInstanciaPaso", 'Int'>
    readonly nombre: FieldRef<"FlujoInstanciaPaso", 'String'>
    readonly descripcion: FieldRef<"FlujoInstanciaPaso", 'String'>
    readonly estado: FieldRef<"FlujoInstanciaPaso", 'String'>
    readonly completado_por: FieldRef<"FlujoInstanciaPaso", 'Int'>
    readonly completado_at: FieldRef<"FlujoInstanciaPaso", 'DateTime'>
    readonly notas: FieldRef<"FlujoInstanciaPaso", 'String'>
  }
    

  // Custom InputTypes
  /**
   * FlujoInstanciaPaso findUnique
   */
  export type FlujoInstanciaPasoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstanciaPaso
     */
    select?: FlujoInstanciaPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaPasoInclude<ExtArgs> | null
    /**
     * Filter, which FlujoInstanciaPaso to fetch.
     */
    where: FlujoInstanciaPasoWhereUniqueInput
  }

  /**
   * FlujoInstanciaPaso findUniqueOrThrow
   */
  export type FlujoInstanciaPasoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstanciaPaso
     */
    select?: FlujoInstanciaPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaPasoInclude<ExtArgs> | null
    /**
     * Filter, which FlujoInstanciaPaso to fetch.
     */
    where: FlujoInstanciaPasoWhereUniqueInput
  }

  /**
   * FlujoInstanciaPaso findFirst
   */
  export type FlujoInstanciaPasoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstanciaPaso
     */
    select?: FlujoInstanciaPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaPasoInclude<ExtArgs> | null
    /**
     * Filter, which FlujoInstanciaPaso to fetch.
     */
    where?: FlujoInstanciaPasoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FlujoInstanciaPasos to fetch.
     */
    orderBy?: FlujoInstanciaPasoOrderByWithRelationInput | FlujoInstanciaPasoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FlujoInstanciaPasos.
     */
    cursor?: FlujoInstanciaPasoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FlujoInstanciaPasos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FlujoInstanciaPasos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FlujoInstanciaPasos.
     */
    distinct?: FlujoInstanciaPasoScalarFieldEnum | FlujoInstanciaPasoScalarFieldEnum[]
  }

  /**
   * FlujoInstanciaPaso findFirstOrThrow
   */
  export type FlujoInstanciaPasoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstanciaPaso
     */
    select?: FlujoInstanciaPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaPasoInclude<ExtArgs> | null
    /**
     * Filter, which FlujoInstanciaPaso to fetch.
     */
    where?: FlujoInstanciaPasoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FlujoInstanciaPasos to fetch.
     */
    orderBy?: FlujoInstanciaPasoOrderByWithRelationInput | FlujoInstanciaPasoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FlujoInstanciaPasos.
     */
    cursor?: FlujoInstanciaPasoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FlujoInstanciaPasos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FlujoInstanciaPasos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FlujoInstanciaPasos.
     */
    distinct?: FlujoInstanciaPasoScalarFieldEnum | FlujoInstanciaPasoScalarFieldEnum[]
  }

  /**
   * FlujoInstanciaPaso findMany
   */
  export type FlujoInstanciaPasoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstanciaPaso
     */
    select?: FlujoInstanciaPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaPasoInclude<ExtArgs> | null
    /**
     * Filter, which FlujoInstanciaPasos to fetch.
     */
    where?: FlujoInstanciaPasoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FlujoInstanciaPasos to fetch.
     */
    orderBy?: FlujoInstanciaPasoOrderByWithRelationInput | FlujoInstanciaPasoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FlujoInstanciaPasos.
     */
    cursor?: FlujoInstanciaPasoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FlujoInstanciaPasos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FlujoInstanciaPasos.
     */
    skip?: number
    distinct?: FlujoInstanciaPasoScalarFieldEnum | FlujoInstanciaPasoScalarFieldEnum[]
  }

  /**
   * FlujoInstanciaPaso create
   */
  export type FlujoInstanciaPasoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstanciaPaso
     */
    select?: FlujoInstanciaPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaPasoInclude<ExtArgs> | null
    /**
     * The data needed to create a FlujoInstanciaPaso.
     */
    data: XOR<FlujoInstanciaPasoCreateInput, FlujoInstanciaPasoUncheckedCreateInput>
  }

  /**
   * FlujoInstanciaPaso createMany
   */
  export type FlujoInstanciaPasoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FlujoInstanciaPasos.
     */
    data: FlujoInstanciaPasoCreateManyInput | FlujoInstanciaPasoCreateManyInput[]
  }

  /**
   * FlujoInstanciaPaso createManyAndReturn
   */
  export type FlujoInstanciaPasoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstanciaPaso
     */
    select?: FlujoInstanciaPasoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many FlujoInstanciaPasos.
     */
    data: FlujoInstanciaPasoCreateManyInput | FlujoInstanciaPasoCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaPasoIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FlujoInstanciaPaso update
   */
  export type FlujoInstanciaPasoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstanciaPaso
     */
    select?: FlujoInstanciaPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaPasoInclude<ExtArgs> | null
    /**
     * The data needed to update a FlujoInstanciaPaso.
     */
    data: XOR<FlujoInstanciaPasoUpdateInput, FlujoInstanciaPasoUncheckedUpdateInput>
    /**
     * Choose, which FlujoInstanciaPaso to update.
     */
    where: FlujoInstanciaPasoWhereUniqueInput
  }

  /**
   * FlujoInstanciaPaso updateMany
   */
  export type FlujoInstanciaPasoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FlujoInstanciaPasos.
     */
    data: XOR<FlujoInstanciaPasoUpdateManyMutationInput, FlujoInstanciaPasoUncheckedUpdateManyInput>
    /**
     * Filter which FlujoInstanciaPasos to update
     */
    where?: FlujoInstanciaPasoWhereInput
  }

  /**
   * FlujoInstanciaPaso upsert
   */
  export type FlujoInstanciaPasoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstanciaPaso
     */
    select?: FlujoInstanciaPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaPasoInclude<ExtArgs> | null
    /**
     * The filter to search for the FlujoInstanciaPaso to update in case it exists.
     */
    where: FlujoInstanciaPasoWhereUniqueInput
    /**
     * In case the FlujoInstanciaPaso found by the `where` argument doesn't exist, create a new FlujoInstanciaPaso with this data.
     */
    create: XOR<FlujoInstanciaPasoCreateInput, FlujoInstanciaPasoUncheckedCreateInput>
    /**
     * In case the FlujoInstanciaPaso was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FlujoInstanciaPasoUpdateInput, FlujoInstanciaPasoUncheckedUpdateInput>
  }

  /**
   * FlujoInstanciaPaso delete
   */
  export type FlujoInstanciaPasoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstanciaPaso
     */
    select?: FlujoInstanciaPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaPasoInclude<ExtArgs> | null
    /**
     * Filter which FlujoInstanciaPaso to delete.
     */
    where: FlujoInstanciaPasoWhereUniqueInput
  }

  /**
   * FlujoInstanciaPaso deleteMany
   */
  export type FlujoInstanciaPasoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FlujoInstanciaPasos to delete
     */
    where?: FlujoInstanciaPasoWhereInput
  }

  /**
   * FlujoInstanciaPaso without action
   */
  export type FlujoInstanciaPasoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FlujoInstanciaPaso
     */
    select?: FlujoInstanciaPasoSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FlujoInstanciaPasoInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const OKRObjetivoScalarFieldEnum: {
    id: 'id',
    titulo: 'titulo',
    descripcion: 'descripcion',
    periodo: 'periodo',
    area: 'area',
    responsable_id: 'responsable_id',
    estado: 'estado',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type OKRObjetivoScalarFieldEnum = (typeof OKRObjetivoScalarFieldEnum)[keyof typeof OKRObjetivoScalarFieldEnum]


  export const OKRKeyResultScalarFieldEnum: {
    id: 'id',
    objetivo_id: 'objetivo_id',
    descripcion: 'descripcion',
    valor_base: 'valor_base',
    valor_target: 'valor_target',
    valor_actual: 'valor_actual',
    tipo: 'tipo',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type OKRKeyResultScalarFieldEnum = (typeof OKRKeyResultScalarFieldEnum)[keyof typeof OKRKeyResultScalarFieldEnum]


  export const OKRCheckinScalarFieldEnum: {
    id: 'id',
    keyresult_id: 'keyresult_id',
    valor: 'valor',
    comentario: 'comentario',
    usuario_id: 'usuario_id',
    created_at: 'created_at'
  };

  export type OKRCheckinScalarFieldEnum = (typeof OKRCheckinScalarFieldEnum)[keyof typeof OKRCheckinScalarFieldEnum]


  export const CursoScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre',
    area: 'area',
    descripcion: 'descripcion',
    estado: 'estado',
    fecha_lanzamiento: 'fecha_lanzamiento',
    brochure_url: 'brochure_url',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type CursoScalarFieldEnum = (typeof CursoScalarFieldEnum)[keyof typeof CursoScalarFieldEnum]


  export const FlujoScalarFieldEnum: {
    id: 'id',
    nombre: 'nombre',
    descripcion: 'descripcion',
    tipo: 'tipo',
    activo: 'activo',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type FlujoScalarFieldEnum = (typeof FlujoScalarFieldEnum)[keyof typeof FlujoScalarFieldEnum]


  export const FlujoPasoScalarFieldEnum: {
    id: 'id',
    flujo_id: 'flujo_id',
    orden: 'orden',
    nombre: 'nombre',
    descripcion: 'descripcion',
    responsable_rol: 'responsable_rol'
  };

  export type FlujoPasoScalarFieldEnum = (typeof FlujoPasoScalarFieldEnum)[keyof typeof FlujoPasoScalarFieldEnum]


  export const FlujoInstanciaScalarFieldEnum: {
    id: 'id',
    flujo_id: 'flujo_id',
    nombre: 'nombre',
    empleado_id: 'empleado_id',
    estado: 'estado',
    creado_por: 'creado_por',
    created_at: 'created_at',
    updated_at: 'updated_at'
  };

  export type FlujoInstanciaScalarFieldEnum = (typeof FlujoInstanciaScalarFieldEnum)[keyof typeof FlujoInstanciaScalarFieldEnum]


  export const FlujoInstanciaPasoScalarFieldEnum: {
    id: 'id',
    instancia_id: 'instancia_id',
    orden: 'orden',
    nombre: 'nombre',
    descripcion: 'descripcion',
    estado: 'estado',
    completado_por: 'completado_por',
    completado_at: 'completado_at',
    notas: 'notas'
  };

  export type FlujoInstanciaPasoScalarFieldEnum = (typeof FlujoInstanciaPasoScalarFieldEnum)[keyof typeof FlujoInstanciaPasoScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    
  /**
   * Deep Input Types
   */


  export type OKRObjetivoWhereInput = {
    AND?: OKRObjetivoWhereInput | OKRObjetivoWhereInput[]
    OR?: OKRObjetivoWhereInput[]
    NOT?: OKRObjetivoWhereInput | OKRObjetivoWhereInput[]
    id?: IntFilter<"OKRObjetivo"> | number
    titulo?: StringFilter<"OKRObjetivo"> | string
    descripcion?: StringNullableFilter<"OKRObjetivo"> | string | null
    periodo?: StringFilter<"OKRObjetivo"> | string
    area?: StringFilter<"OKRObjetivo"> | string
    responsable_id?: IntFilter<"OKRObjetivo"> | number
    estado?: StringFilter<"OKRObjetivo"> | string
    created_at?: DateTimeFilter<"OKRObjetivo"> | Date | string
    updated_at?: DateTimeFilter<"OKRObjetivo"> | Date | string
    keyresults?: OKRKeyResultListRelationFilter
  }

  export type OKRObjetivoOrderByWithRelationInput = {
    id?: SortOrder
    titulo?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    periodo?: SortOrder
    area?: SortOrder
    responsable_id?: SortOrder
    estado?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    keyresults?: OKRKeyResultOrderByRelationAggregateInput
  }

  export type OKRObjetivoWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: OKRObjetivoWhereInput | OKRObjetivoWhereInput[]
    OR?: OKRObjetivoWhereInput[]
    NOT?: OKRObjetivoWhereInput | OKRObjetivoWhereInput[]
    titulo?: StringFilter<"OKRObjetivo"> | string
    descripcion?: StringNullableFilter<"OKRObjetivo"> | string | null
    periodo?: StringFilter<"OKRObjetivo"> | string
    area?: StringFilter<"OKRObjetivo"> | string
    responsable_id?: IntFilter<"OKRObjetivo"> | number
    estado?: StringFilter<"OKRObjetivo"> | string
    created_at?: DateTimeFilter<"OKRObjetivo"> | Date | string
    updated_at?: DateTimeFilter<"OKRObjetivo"> | Date | string
    keyresults?: OKRKeyResultListRelationFilter
  }, "id">

  export type OKRObjetivoOrderByWithAggregationInput = {
    id?: SortOrder
    titulo?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    periodo?: SortOrder
    area?: SortOrder
    responsable_id?: SortOrder
    estado?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: OKRObjetivoCountOrderByAggregateInput
    _avg?: OKRObjetivoAvgOrderByAggregateInput
    _max?: OKRObjetivoMaxOrderByAggregateInput
    _min?: OKRObjetivoMinOrderByAggregateInput
    _sum?: OKRObjetivoSumOrderByAggregateInput
  }

  export type OKRObjetivoScalarWhereWithAggregatesInput = {
    AND?: OKRObjetivoScalarWhereWithAggregatesInput | OKRObjetivoScalarWhereWithAggregatesInput[]
    OR?: OKRObjetivoScalarWhereWithAggregatesInput[]
    NOT?: OKRObjetivoScalarWhereWithAggregatesInput | OKRObjetivoScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"OKRObjetivo"> | number
    titulo?: StringWithAggregatesFilter<"OKRObjetivo"> | string
    descripcion?: StringNullableWithAggregatesFilter<"OKRObjetivo"> | string | null
    periodo?: StringWithAggregatesFilter<"OKRObjetivo"> | string
    area?: StringWithAggregatesFilter<"OKRObjetivo"> | string
    responsable_id?: IntWithAggregatesFilter<"OKRObjetivo"> | number
    estado?: StringWithAggregatesFilter<"OKRObjetivo"> | string
    created_at?: DateTimeWithAggregatesFilter<"OKRObjetivo"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"OKRObjetivo"> | Date | string
  }

  export type OKRKeyResultWhereInput = {
    AND?: OKRKeyResultWhereInput | OKRKeyResultWhereInput[]
    OR?: OKRKeyResultWhereInput[]
    NOT?: OKRKeyResultWhereInput | OKRKeyResultWhereInput[]
    id?: IntFilter<"OKRKeyResult"> | number
    objetivo_id?: IntFilter<"OKRKeyResult"> | number
    descripcion?: StringFilter<"OKRKeyResult"> | string
    valor_base?: FloatFilter<"OKRKeyResult"> | number
    valor_target?: FloatFilter<"OKRKeyResult"> | number
    valor_actual?: FloatFilter<"OKRKeyResult"> | number
    tipo?: StringFilter<"OKRKeyResult"> | string
    created_at?: DateTimeFilter<"OKRKeyResult"> | Date | string
    updated_at?: DateTimeFilter<"OKRKeyResult"> | Date | string
    objetivo?: XOR<OKRObjetivoRelationFilter, OKRObjetivoWhereInput>
    checkins?: OKRCheckinListRelationFilter
  }

  export type OKRKeyResultOrderByWithRelationInput = {
    id?: SortOrder
    objetivo_id?: SortOrder
    descripcion?: SortOrder
    valor_base?: SortOrder
    valor_target?: SortOrder
    valor_actual?: SortOrder
    tipo?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    objetivo?: OKRObjetivoOrderByWithRelationInput
    checkins?: OKRCheckinOrderByRelationAggregateInput
  }

  export type OKRKeyResultWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: OKRKeyResultWhereInput | OKRKeyResultWhereInput[]
    OR?: OKRKeyResultWhereInput[]
    NOT?: OKRKeyResultWhereInput | OKRKeyResultWhereInput[]
    objetivo_id?: IntFilter<"OKRKeyResult"> | number
    descripcion?: StringFilter<"OKRKeyResult"> | string
    valor_base?: FloatFilter<"OKRKeyResult"> | number
    valor_target?: FloatFilter<"OKRKeyResult"> | number
    valor_actual?: FloatFilter<"OKRKeyResult"> | number
    tipo?: StringFilter<"OKRKeyResult"> | string
    created_at?: DateTimeFilter<"OKRKeyResult"> | Date | string
    updated_at?: DateTimeFilter<"OKRKeyResult"> | Date | string
    objetivo?: XOR<OKRObjetivoRelationFilter, OKRObjetivoWhereInput>
    checkins?: OKRCheckinListRelationFilter
  }, "id">

  export type OKRKeyResultOrderByWithAggregationInput = {
    id?: SortOrder
    objetivo_id?: SortOrder
    descripcion?: SortOrder
    valor_base?: SortOrder
    valor_target?: SortOrder
    valor_actual?: SortOrder
    tipo?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: OKRKeyResultCountOrderByAggregateInput
    _avg?: OKRKeyResultAvgOrderByAggregateInput
    _max?: OKRKeyResultMaxOrderByAggregateInput
    _min?: OKRKeyResultMinOrderByAggregateInput
    _sum?: OKRKeyResultSumOrderByAggregateInput
  }

  export type OKRKeyResultScalarWhereWithAggregatesInput = {
    AND?: OKRKeyResultScalarWhereWithAggregatesInput | OKRKeyResultScalarWhereWithAggregatesInput[]
    OR?: OKRKeyResultScalarWhereWithAggregatesInput[]
    NOT?: OKRKeyResultScalarWhereWithAggregatesInput | OKRKeyResultScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"OKRKeyResult"> | number
    objetivo_id?: IntWithAggregatesFilter<"OKRKeyResult"> | number
    descripcion?: StringWithAggregatesFilter<"OKRKeyResult"> | string
    valor_base?: FloatWithAggregatesFilter<"OKRKeyResult"> | number
    valor_target?: FloatWithAggregatesFilter<"OKRKeyResult"> | number
    valor_actual?: FloatWithAggregatesFilter<"OKRKeyResult"> | number
    tipo?: StringWithAggregatesFilter<"OKRKeyResult"> | string
    created_at?: DateTimeWithAggregatesFilter<"OKRKeyResult"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"OKRKeyResult"> | Date | string
  }

  export type OKRCheckinWhereInput = {
    AND?: OKRCheckinWhereInput | OKRCheckinWhereInput[]
    OR?: OKRCheckinWhereInput[]
    NOT?: OKRCheckinWhereInput | OKRCheckinWhereInput[]
    id?: IntFilter<"OKRCheckin"> | number
    keyresult_id?: IntFilter<"OKRCheckin"> | number
    valor?: FloatFilter<"OKRCheckin"> | number
    comentario?: StringNullableFilter<"OKRCheckin"> | string | null
    usuario_id?: IntFilter<"OKRCheckin"> | number
    created_at?: DateTimeFilter<"OKRCheckin"> | Date | string
    keyresult?: XOR<OKRKeyResultRelationFilter, OKRKeyResultWhereInput>
  }

  export type OKRCheckinOrderByWithRelationInput = {
    id?: SortOrder
    keyresult_id?: SortOrder
    valor?: SortOrder
    comentario?: SortOrderInput | SortOrder
    usuario_id?: SortOrder
    created_at?: SortOrder
    keyresult?: OKRKeyResultOrderByWithRelationInput
  }

  export type OKRCheckinWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: OKRCheckinWhereInput | OKRCheckinWhereInput[]
    OR?: OKRCheckinWhereInput[]
    NOT?: OKRCheckinWhereInput | OKRCheckinWhereInput[]
    keyresult_id?: IntFilter<"OKRCheckin"> | number
    valor?: FloatFilter<"OKRCheckin"> | number
    comentario?: StringNullableFilter<"OKRCheckin"> | string | null
    usuario_id?: IntFilter<"OKRCheckin"> | number
    created_at?: DateTimeFilter<"OKRCheckin"> | Date | string
    keyresult?: XOR<OKRKeyResultRelationFilter, OKRKeyResultWhereInput>
  }, "id">

  export type OKRCheckinOrderByWithAggregationInput = {
    id?: SortOrder
    keyresult_id?: SortOrder
    valor?: SortOrder
    comentario?: SortOrderInput | SortOrder
    usuario_id?: SortOrder
    created_at?: SortOrder
    _count?: OKRCheckinCountOrderByAggregateInput
    _avg?: OKRCheckinAvgOrderByAggregateInput
    _max?: OKRCheckinMaxOrderByAggregateInput
    _min?: OKRCheckinMinOrderByAggregateInput
    _sum?: OKRCheckinSumOrderByAggregateInput
  }

  export type OKRCheckinScalarWhereWithAggregatesInput = {
    AND?: OKRCheckinScalarWhereWithAggregatesInput | OKRCheckinScalarWhereWithAggregatesInput[]
    OR?: OKRCheckinScalarWhereWithAggregatesInput[]
    NOT?: OKRCheckinScalarWhereWithAggregatesInput | OKRCheckinScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"OKRCheckin"> | number
    keyresult_id?: IntWithAggregatesFilter<"OKRCheckin"> | number
    valor?: FloatWithAggregatesFilter<"OKRCheckin"> | number
    comentario?: StringNullableWithAggregatesFilter<"OKRCheckin"> | string | null
    usuario_id?: IntWithAggregatesFilter<"OKRCheckin"> | number
    created_at?: DateTimeWithAggregatesFilter<"OKRCheckin"> | Date | string
  }

  export type CursoWhereInput = {
    AND?: CursoWhereInput | CursoWhereInput[]
    OR?: CursoWhereInput[]
    NOT?: CursoWhereInput | CursoWhereInput[]
    id?: IntFilter<"Curso"> | number
    nombre?: StringFilter<"Curso"> | string
    area?: StringFilter<"Curso"> | string
    descripcion?: StringNullableFilter<"Curso"> | string | null
    estado?: StringFilter<"Curso"> | string
    fecha_lanzamiento?: DateTimeNullableFilter<"Curso"> | Date | string | null
    brochure_url?: StringNullableFilter<"Curso"> | string | null
    created_at?: DateTimeFilter<"Curso"> | Date | string
    updated_at?: DateTimeFilter<"Curso"> | Date | string
  }

  export type CursoOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    area?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    estado?: SortOrder
    fecha_lanzamiento?: SortOrderInput | SortOrder
    brochure_url?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type CursoWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: CursoWhereInput | CursoWhereInput[]
    OR?: CursoWhereInput[]
    NOT?: CursoWhereInput | CursoWhereInput[]
    nombre?: StringFilter<"Curso"> | string
    area?: StringFilter<"Curso"> | string
    descripcion?: StringNullableFilter<"Curso"> | string | null
    estado?: StringFilter<"Curso"> | string
    fecha_lanzamiento?: DateTimeNullableFilter<"Curso"> | Date | string | null
    brochure_url?: StringNullableFilter<"Curso"> | string | null
    created_at?: DateTimeFilter<"Curso"> | Date | string
    updated_at?: DateTimeFilter<"Curso"> | Date | string
  }, "id">

  export type CursoOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    area?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    estado?: SortOrder
    fecha_lanzamiento?: SortOrderInput | SortOrder
    brochure_url?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: CursoCountOrderByAggregateInput
    _avg?: CursoAvgOrderByAggregateInput
    _max?: CursoMaxOrderByAggregateInput
    _min?: CursoMinOrderByAggregateInput
    _sum?: CursoSumOrderByAggregateInput
  }

  export type CursoScalarWhereWithAggregatesInput = {
    AND?: CursoScalarWhereWithAggregatesInput | CursoScalarWhereWithAggregatesInput[]
    OR?: CursoScalarWhereWithAggregatesInput[]
    NOT?: CursoScalarWhereWithAggregatesInput | CursoScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Curso"> | number
    nombre?: StringWithAggregatesFilter<"Curso"> | string
    area?: StringWithAggregatesFilter<"Curso"> | string
    descripcion?: StringNullableWithAggregatesFilter<"Curso"> | string | null
    estado?: StringWithAggregatesFilter<"Curso"> | string
    fecha_lanzamiento?: DateTimeNullableWithAggregatesFilter<"Curso"> | Date | string | null
    brochure_url?: StringNullableWithAggregatesFilter<"Curso"> | string | null
    created_at?: DateTimeWithAggregatesFilter<"Curso"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"Curso"> | Date | string
  }

  export type FlujoWhereInput = {
    AND?: FlujoWhereInput | FlujoWhereInput[]
    OR?: FlujoWhereInput[]
    NOT?: FlujoWhereInput | FlujoWhereInput[]
    id?: IntFilter<"Flujo"> | number
    nombre?: StringFilter<"Flujo"> | string
    descripcion?: StringNullableFilter<"Flujo"> | string | null
    tipo?: StringFilter<"Flujo"> | string
    activo?: BoolFilter<"Flujo"> | boolean
    created_at?: DateTimeFilter<"Flujo"> | Date | string
    updated_at?: DateTimeFilter<"Flujo"> | Date | string
    pasos?: FlujoPasoListRelationFilter
    instancias?: FlujoInstanciaListRelationFilter
  }

  export type FlujoOrderByWithRelationInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    tipo?: SortOrder
    activo?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    pasos?: FlujoPasoOrderByRelationAggregateInput
    instancias?: FlujoInstanciaOrderByRelationAggregateInput
  }

  export type FlujoWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: FlujoWhereInput | FlujoWhereInput[]
    OR?: FlujoWhereInput[]
    NOT?: FlujoWhereInput | FlujoWhereInput[]
    nombre?: StringFilter<"Flujo"> | string
    descripcion?: StringNullableFilter<"Flujo"> | string | null
    tipo?: StringFilter<"Flujo"> | string
    activo?: BoolFilter<"Flujo"> | boolean
    created_at?: DateTimeFilter<"Flujo"> | Date | string
    updated_at?: DateTimeFilter<"Flujo"> | Date | string
    pasos?: FlujoPasoListRelationFilter
    instancias?: FlujoInstanciaListRelationFilter
  }, "id">

  export type FlujoOrderByWithAggregationInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    tipo?: SortOrder
    activo?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: FlujoCountOrderByAggregateInput
    _avg?: FlujoAvgOrderByAggregateInput
    _max?: FlujoMaxOrderByAggregateInput
    _min?: FlujoMinOrderByAggregateInput
    _sum?: FlujoSumOrderByAggregateInput
  }

  export type FlujoScalarWhereWithAggregatesInput = {
    AND?: FlujoScalarWhereWithAggregatesInput | FlujoScalarWhereWithAggregatesInput[]
    OR?: FlujoScalarWhereWithAggregatesInput[]
    NOT?: FlujoScalarWhereWithAggregatesInput | FlujoScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Flujo"> | number
    nombre?: StringWithAggregatesFilter<"Flujo"> | string
    descripcion?: StringNullableWithAggregatesFilter<"Flujo"> | string | null
    tipo?: StringWithAggregatesFilter<"Flujo"> | string
    activo?: BoolWithAggregatesFilter<"Flujo"> | boolean
    created_at?: DateTimeWithAggregatesFilter<"Flujo"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"Flujo"> | Date | string
  }

  export type FlujoPasoWhereInput = {
    AND?: FlujoPasoWhereInput | FlujoPasoWhereInput[]
    OR?: FlujoPasoWhereInput[]
    NOT?: FlujoPasoWhereInput | FlujoPasoWhereInput[]
    id?: IntFilter<"FlujoPaso"> | number
    flujo_id?: IntFilter<"FlujoPaso"> | number
    orden?: IntFilter<"FlujoPaso"> | number
    nombre?: StringFilter<"FlujoPaso"> | string
    descripcion?: StringNullableFilter<"FlujoPaso"> | string | null
    responsable_rol?: StringFilter<"FlujoPaso"> | string
    flujo?: XOR<FlujoRelationFilter, FlujoWhereInput>
  }

  export type FlujoPasoOrderByWithRelationInput = {
    id?: SortOrder
    flujo_id?: SortOrder
    orden?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    responsable_rol?: SortOrder
    flujo?: FlujoOrderByWithRelationInput
  }

  export type FlujoPasoWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: FlujoPasoWhereInput | FlujoPasoWhereInput[]
    OR?: FlujoPasoWhereInput[]
    NOT?: FlujoPasoWhereInput | FlujoPasoWhereInput[]
    flujo_id?: IntFilter<"FlujoPaso"> | number
    orden?: IntFilter<"FlujoPaso"> | number
    nombre?: StringFilter<"FlujoPaso"> | string
    descripcion?: StringNullableFilter<"FlujoPaso"> | string | null
    responsable_rol?: StringFilter<"FlujoPaso"> | string
    flujo?: XOR<FlujoRelationFilter, FlujoWhereInput>
  }, "id">

  export type FlujoPasoOrderByWithAggregationInput = {
    id?: SortOrder
    flujo_id?: SortOrder
    orden?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    responsable_rol?: SortOrder
    _count?: FlujoPasoCountOrderByAggregateInput
    _avg?: FlujoPasoAvgOrderByAggregateInput
    _max?: FlujoPasoMaxOrderByAggregateInput
    _min?: FlujoPasoMinOrderByAggregateInput
    _sum?: FlujoPasoSumOrderByAggregateInput
  }

  export type FlujoPasoScalarWhereWithAggregatesInput = {
    AND?: FlujoPasoScalarWhereWithAggregatesInput | FlujoPasoScalarWhereWithAggregatesInput[]
    OR?: FlujoPasoScalarWhereWithAggregatesInput[]
    NOT?: FlujoPasoScalarWhereWithAggregatesInput | FlujoPasoScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"FlujoPaso"> | number
    flujo_id?: IntWithAggregatesFilter<"FlujoPaso"> | number
    orden?: IntWithAggregatesFilter<"FlujoPaso"> | number
    nombre?: StringWithAggregatesFilter<"FlujoPaso"> | string
    descripcion?: StringNullableWithAggregatesFilter<"FlujoPaso"> | string | null
    responsable_rol?: StringWithAggregatesFilter<"FlujoPaso"> | string
  }

  export type FlujoInstanciaWhereInput = {
    AND?: FlujoInstanciaWhereInput | FlujoInstanciaWhereInput[]
    OR?: FlujoInstanciaWhereInput[]
    NOT?: FlujoInstanciaWhereInput | FlujoInstanciaWhereInput[]
    id?: IntFilter<"FlujoInstancia"> | number
    flujo_id?: IntFilter<"FlujoInstancia"> | number
    nombre?: StringFilter<"FlujoInstancia"> | string
    empleado_id?: IntNullableFilter<"FlujoInstancia"> | number | null
    estado?: StringFilter<"FlujoInstancia"> | string
    creado_por?: IntFilter<"FlujoInstancia"> | number
    created_at?: DateTimeFilter<"FlujoInstancia"> | Date | string
    updated_at?: DateTimeFilter<"FlujoInstancia"> | Date | string
    flujo?: XOR<FlujoRelationFilter, FlujoWhereInput>
    pasos?: FlujoInstanciaPasoListRelationFilter
  }

  export type FlujoInstanciaOrderByWithRelationInput = {
    id?: SortOrder
    flujo_id?: SortOrder
    nombre?: SortOrder
    empleado_id?: SortOrderInput | SortOrder
    estado?: SortOrder
    creado_por?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    flujo?: FlujoOrderByWithRelationInput
    pasos?: FlujoInstanciaPasoOrderByRelationAggregateInput
  }

  export type FlujoInstanciaWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: FlujoInstanciaWhereInput | FlujoInstanciaWhereInput[]
    OR?: FlujoInstanciaWhereInput[]
    NOT?: FlujoInstanciaWhereInput | FlujoInstanciaWhereInput[]
    flujo_id?: IntFilter<"FlujoInstancia"> | number
    nombre?: StringFilter<"FlujoInstancia"> | string
    empleado_id?: IntNullableFilter<"FlujoInstancia"> | number | null
    estado?: StringFilter<"FlujoInstancia"> | string
    creado_por?: IntFilter<"FlujoInstancia"> | number
    created_at?: DateTimeFilter<"FlujoInstancia"> | Date | string
    updated_at?: DateTimeFilter<"FlujoInstancia"> | Date | string
    flujo?: XOR<FlujoRelationFilter, FlujoWhereInput>
    pasos?: FlujoInstanciaPasoListRelationFilter
  }, "id">

  export type FlujoInstanciaOrderByWithAggregationInput = {
    id?: SortOrder
    flujo_id?: SortOrder
    nombre?: SortOrder
    empleado_id?: SortOrderInput | SortOrder
    estado?: SortOrder
    creado_por?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
    _count?: FlujoInstanciaCountOrderByAggregateInput
    _avg?: FlujoInstanciaAvgOrderByAggregateInput
    _max?: FlujoInstanciaMaxOrderByAggregateInput
    _min?: FlujoInstanciaMinOrderByAggregateInput
    _sum?: FlujoInstanciaSumOrderByAggregateInput
  }

  export type FlujoInstanciaScalarWhereWithAggregatesInput = {
    AND?: FlujoInstanciaScalarWhereWithAggregatesInput | FlujoInstanciaScalarWhereWithAggregatesInput[]
    OR?: FlujoInstanciaScalarWhereWithAggregatesInput[]
    NOT?: FlujoInstanciaScalarWhereWithAggregatesInput | FlujoInstanciaScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"FlujoInstancia"> | number
    flujo_id?: IntWithAggregatesFilter<"FlujoInstancia"> | number
    nombre?: StringWithAggregatesFilter<"FlujoInstancia"> | string
    empleado_id?: IntNullableWithAggregatesFilter<"FlujoInstancia"> | number | null
    estado?: StringWithAggregatesFilter<"FlujoInstancia"> | string
    creado_por?: IntWithAggregatesFilter<"FlujoInstancia"> | number
    created_at?: DateTimeWithAggregatesFilter<"FlujoInstancia"> | Date | string
    updated_at?: DateTimeWithAggregatesFilter<"FlujoInstancia"> | Date | string
  }

  export type FlujoInstanciaPasoWhereInput = {
    AND?: FlujoInstanciaPasoWhereInput | FlujoInstanciaPasoWhereInput[]
    OR?: FlujoInstanciaPasoWhereInput[]
    NOT?: FlujoInstanciaPasoWhereInput | FlujoInstanciaPasoWhereInput[]
    id?: IntFilter<"FlujoInstanciaPaso"> | number
    instancia_id?: IntFilter<"FlujoInstanciaPaso"> | number
    orden?: IntFilter<"FlujoInstanciaPaso"> | number
    nombre?: StringFilter<"FlujoInstanciaPaso"> | string
    descripcion?: StringNullableFilter<"FlujoInstanciaPaso"> | string | null
    estado?: StringFilter<"FlujoInstanciaPaso"> | string
    completado_por?: IntNullableFilter<"FlujoInstanciaPaso"> | number | null
    completado_at?: DateTimeNullableFilter<"FlujoInstanciaPaso"> | Date | string | null
    notas?: StringNullableFilter<"FlujoInstanciaPaso"> | string | null
    instancia?: XOR<FlujoInstanciaRelationFilter, FlujoInstanciaWhereInput>
  }

  export type FlujoInstanciaPasoOrderByWithRelationInput = {
    id?: SortOrder
    instancia_id?: SortOrder
    orden?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    estado?: SortOrder
    completado_por?: SortOrderInput | SortOrder
    completado_at?: SortOrderInput | SortOrder
    notas?: SortOrderInput | SortOrder
    instancia?: FlujoInstanciaOrderByWithRelationInput
  }

  export type FlujoInstanciaPasoWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: FlujoInstanciaPasoWhereInput | FlujoInstanciaPasoWhereInput[]
    OR?: FlujoInstanciaPasoWhereInput[]
    NOT?: FlujoInstanciaPasoWhereInput | FlujoInstanciaPasoWhereInput[]
    instancia_id?: IntFilter<"FlujoInstanciaPaso"> | number
    orden?: IntFilter<"FlujoInstanciaPaso"> | number
    nombre?: StringFilter<"FlujoInstanciaPaso"> | string
    descripcion?: StringNullableFilter<"FlujoInstanciaPaso"> | string | null
    estado?: StringFilter<"FlujoInstanciaPaso"> | string
    completado_por?: IntNullableFilter<"FlujoInstanciaPaso"> | number | null
    completado_at?: DateTimeNullableFilter<"FlujoInstanciaPaso"> | Date | string | null
    notas?: StringNullableFilter<"FlujoInstanciaPaso"> | string | null
    instancia?: XOR<FlujoInstanciaRelationFilter, FlujoInstanciaWhereInput>
  }, "id">

  export type FlujoInstanciaPasoOrderByWithAggregationInput = {
    id?: SortOrder
    instancia_id?: SortOrder
    orden?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    estado?: SortOrder
    completado_por?: SortOrderInput | SortOrder
    completado_at?: SortOrderInput | SortOrder
    notas?: SortOrderInput | SortOrder
    _count?: FlujoInstanciaPasoCountOrderByAggregateInput
    _avg?: FlujoInstanciaPasoAvgOrderByAggregateInput
    _max?: FlujoInstanciaPasoMaxOrderByAggregateInput
    _min?: FlujoInstanciaPasoMinOrderByAggregateInput
    _sum?: FlujoInstanciaPasoSumOrderByAggregateInput
  }

  export type FlujoInstanciaPasoScalarWhereWithAggregatesInput = {
    AND?: FlujoInstanciaPasoScalarWhereWithAggregatesInput | FlujoInstanciaPasoScalarWhereWithAggregatesInput[]
    OR?: FlujoInstanciaPasoScalarWhereWithAggregatesInput[]
    NOT?: FlujoInstanciaPasoScalarWhereWithAggregatesInput | FlujoInstanciaPasoScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"FlujoInstanciaPaso"> | number
    instancia_id?: IntWithAggregatesFilter<"FlujoInstanciaPaso"> | number
    orden?: IntWithAggregatesFilter<"FlujoInstanciaPaso"> | number
    nombre?: StringWithAggregatesFilter<"FlujoInstanciaPaso"> | string
    descripcion?: StringNullableWithAggregatesFilter<"FlujoInstanciaPaso"> | string | null
    estado?: StringWithAggregatesFilter<"FlujoInstanciaPaso"> | string
    completado_por?: IntNullableWithAggregatesFilter<"FlujoInstanciaPaso"> | number | null
    completado_at?: DateTimeNullableWithAggregatesFilter<"FlujoInstanciaPaso"> | Date | string | null
    notas?: StringNullableWithAggregatesFilter<"FlujoInstanciaPaso"> | string | null
  }

  export type OKRObjetivoCreateInput = {
    titulo: string
    descripcion?: string | null
    periodo: string
    area: string
    responsable_id: number
    estado?: string
    created_at?: Date | string
    updated_at?: Date | string
    keyresults?: OKRKeyResultCreateNestedManyWithoutObjetivoInput
  }

  export type OKRObjetivoUncheckedCreateInput = {
    id?: number
    titulo: string
    descripcion?: string | null
    periodo: string
    area: string
    responsable_id: number
    estado?: string
    created_at?: Date | string
    updated_at?: Date | string
    keyresults?: OKRKeyResultUncheckedCreateNestedManyWithoutObjetivoInput
  }

  export type OKRObjetivoUpdateInput = {
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    periodo?: StringFieldUpdateOperationsInput | string
    area?: StringFieldUpdateOperationsInput | string
    responsable_id?: IntFieldUpdateOperationsInput | number
    estado?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    keyresults?: OKRKeyResultUpdateManyWithoutObjetivoNestedInput
  }

  export type OKRObjetivoUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    periodo?: StringFieldUpdateOperationsInput | string
    area?: StringFieldUpdateOperationsInput | string
    responsable_id?: IntFieldUpdateOperationsInput | number
    estado?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    keyresults?: OKRKeyResultUncheckedUpdateManyWithoutObjetivoNestedInput
  }

  export type OKRObjetivoCreateManyInput = {
    id?: number
    titulo: string
    descripcion?: string | null
    periodo: string
    area: string
    responsable_id: number
    estado?: string
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type OKRObjetivoUpdateManyMutationInput = {
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    periodo?: StringFieldUpdateOperationsInput | string
    area?: StringFieldUpdateOperationsInput | string
    responsable_id?: IntFieldUpdateOperationsInput | number
    estado?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OKRObjetivoUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    periodo?: StringFieldUpdateOperationsInput | string
    area?: StringFieldUpdateOperationsInput | string
    responsable_id?: IntFieldUpdateOperationsInput | number
    estado?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OKRKeyResultCreateInput = {
    descripcion: string
    valor_base?: number
    valor_target: number
    valor_actual?: number
    tipo?: string
    created_at?: Date | string
    updated_at?: Date | string
    objetivo: OKRObjetivoCreateNestedOneWithoutKeyresultsInput
    checkins?: OKRCheckinCreateNestedManyWithoutKeyresultInput
  }

  export type OKRKeyResultUncheckedCreateInput = {
    id?: number
    objetivo_id: number
    descripcion: string
    valor_base?: number
    valor_target: number
    valor_actual?: number
    tipo?: string
    created_at?: Date | string
    updated_at?: Date | string
    checkins?: OKRCheckinUncheckedCreateNestedManyWithoutKeyresultInput
  }

  export type OKRKeyResultUpdateInput = {
    descripcion?: StringFieldUpdateOperationsInput | string
    valor_base?: FloatFieldUpdateOperationsInput | number
    valor_target?: FloatFieldUpdateOperationsInput | number
    valor_actual?: FloatFieldUpdateOperationsInput | number
    tipo?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    objetivo?: OKRObjetivoUpdateOneRequiredWithoutKeyresultsNestedInput
    checkins?: OKRCheckinUpdateManyWithoutKeyresultNestedInput
  }

  export type OKRKeyResultUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    objetivo_id?: IntFieldUpdateOperationsInput | number
    descripcion?: StringFieldUpdateOperationsInput | string
    valor_base?: FloatFieldUpdateOperationsInput | number
    valor_target?: FloatFieldUpdateOperationsInput | number
    valor_actual?: FloatFieldUpdateOperationsInput | number
    tipo?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    checkins?: OKRCheckinUncheckedUpdateManyWithoutKeyresultNestedInput
  }

  export type OKRKeyResultCreateManyInput = {
    id?: number
    objetivo_id: number
    descripcion: string
    valor_base?: number
    valor_target: number
    valor_actual?: number
    tipo?: string
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type OKRKeyResultUpdateManyMutationInput = {
    descripcion?: StringFieldUpdateOperationsInput | string
    valor_base?: FloatFieldUpdateOperationsInput | number
    valor_target?: FloatFieldUpdateOperationsInput | number
    valor_actual?: FloatFieldUpdateOperationsInput | number
    tipo?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OKRKeyResultUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    objetivo_id?: IntFieldUpdateOperationsInput | number
    descripcion?: StringFieldUpdateOperationsInput | string
    valor_base?: FloatFieldUpdateOperationsInput | number
    valor_target?: FloatFieldUpdateOperationsInput | number
    valor_actual?: FloatFieldUpdateOperationsInput | number
    tipo?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OKRCheckinCreateInput = {
    valor: number
    comentario?: string | null
    usuario_id: number
    created_at?: Date | string
    keyresult: OKRKeyResultCreateNestedOneWithoutCheckinsInput
  }

  export type OKRCheckinUncheckedCreateInput = {
    id?: number
    keyresult_id: number
    valor: number
    comentario?: string | null
    usuario_id: number
    created_at?: Date | string
  }

  export type OKRCheckinUpdateInput = {
    valor?: FloatFieldUpdateOperationsInput | number
    comentario?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_id?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    keyresult?: OKRKeyResultUpdateOneRequiredWithoutCheckinsNestedInput
  }

  export type OKRCheckinUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    keyresult_id?: IntFieldUpdateOperationsInput | number
    valor?: FloatFieldUpdateOperationsInput | number
    comentario?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_id?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OKRCheckinCreateManyInput = {
    id?: number
    keyresult_id: number
    valor: number
    comentario?: string | null
    usuario_id: number
    created_at?: Date | string
  }

  export type OKRCheckinUpdateManyMutationInput = {
    valor?: FloatFieldUpdateOperationsInput | number
    comentario?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_id?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OKRCheckinUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    keyresult_id?: IntFieldUpdateOperationsInput | number
    valor?: FloatFieldUpdateOperationsInput | number
    comentario?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_id?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CursoCreateInput = {
    nombre: string
    area: string
    descripcion?: string | null
    estado?: string
    fecha_lanzamiento?: Date | string | null
    brochure_url?: string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type CursoUncheckedCreateInput = {
    id?: number
    nombre: string
    area: string
    descripcion?: string | null
    estado?: string
    fecha_lanzamiento?: Date | string | null
    brochure_url?: string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type CursoUpdateInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    area?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: StringFieldUpdateOperationsInput | string
    fecha_lanzamiento?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    brochure_url?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CursoUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    area?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: StringFieldUpdateOperationsInput | string
    fecha_lanzamiento?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    brochure_url?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CursoCreateManyInput = {
    id?: number
    nombre: string
    area: string
    descripcion?: string | null
    estado?: string
    fecha_lanzamiento?: Date | string | null
    brochure_url?: string | null
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type CursoUpdateManyMutationInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    area?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: StringFieldUpdateOperationsInput | string
    fecha_lanzamiento?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    brochure_url?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CursoUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    area?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: StringFieldUpdateOperationsInput | string
    fecha_lanzamiento?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    brochure_url?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FlujoCreateInput = {
    nombre: string
    descripcion?: string | null
    tipo?: string
    activo?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    pasos?: FlujoPasoCreateNestedManyWithoutFlujoInput
    instancias?: FlujoInstanciaCreateNestedManyWithoutFlujoInput
  }

  export type FlujoUncheckedCreateInput = {
    id?: number
    nombre: string
    descripcion?: string | null
    tipo?: string
    activo?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    pasos?: FlujoPasoUncheckedCreateNestedManyWithoutFlujoInput
    instancias?: FlujoInstanciaUncheckedCreateNestedManyWithoutFlujoInput
  }

  export type FlujoUpdateInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    tipo?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pasos?: FlujoPasoUpdateManyWithoutFlujoNestedInput
    instancias?: FlujoInstanciaUpdateManyWithoutFlujoNestedInput
  }

  export type FlujoUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    tipo?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pasos?: FlujoPasoUncheckedUpdateManyWithoutFlujoNestedInput
    instancias?: FlujoInstanciaUncheckedUpdateManyWithoutFlujoNestedInput
  }

  export type FlujoCreateManyInput = {
    id?: number
    nombre: string
    descripcion?: string | null
    tipo?: string
    activo?: boolean
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type FlujoUpdateManyMutationInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    tipo?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FlujoUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    tipo?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FlujoPasoCreateInput = {
    orden: number
    nombre: string
    descripcion?: string | null
    responsable_rol?: string
    flujo: FlujoCreateNestedOneWithoutPasosInput
  }

  export type FlujoPasoUncheckedCreateInput = {
    id?: number
    flujo_id: number
    orden: number
    nombre: string
    descripcion?: string | null
    responsable_rol?: string
  }

  export type FlujoPasoUpdateInput = {
    orden?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    responsable_rol?: StringFieldUpdateOperationsInput | string
    flujo?: FlujoUpdateOneRequiredWithoutPasosNestedInput
  }

  export type FlujoPasoUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    flujo_id?: IntFieldUpdateOperationsInput | number
    orden?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    responsable_rol?: StringFieldUpdateOperationsInput | string
  }

  export type FlujoPasoCreateManyInput = {
    id?: number
    flujo_id: number
    orden: number
    nombre: string
    descripcion?: string | null
    responsable_rol?: string
  }

  export type FlujoPasoUpdateManyMutationInput = {
    orden?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    responsable_rol?: StringFieldUpdateOperationsInput | string
  }

  export type FlujoPasoUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    flujo_id?: IntFieldUpdateOperationsInput | number
    orden?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    responsable_rol?: StringFieldUpdateOperationsInput | string
  }

  export type FlujoInstanciaCreateInput = {
    nombre: string
    empleado_id?: number | null
    estado?: string
    creado_por: number
    created_at?: Date | string
    updated_at?: Date | string
    flujo: FlujoCreateNestedOneWithoutInstanciasInput
    pasos?: FlujoInstanciaPasoCreateNestedManyWithoutInstanciaInput
  }

  export type FlujoInstanciaUncheckedCreateInput = {
    id?: number
    flujo_id: number
    nombre: string
    empleado_id?: number | null
    estado?: string
    creado_por: number
    created_at?: Date | string
    updated_at?: Date | string
    pasos?: FlujoInstanciaPasoUncheckedCreateNestedManyWithoutInstanciaInput
  }

  export type FlujoInstanciaUpdateInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    empleado_id?: NullableIntFieldUpdateOperationsInput | number | null
    estado?: StringFieldUpdateOperationsInput | string
    creado_por?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    flujo?: FlujoUpdateOneRequiredWithoutInstanciasNestedInput
    pasos?: FlujoInstanciaPasoUpdateManyWithoutInstanciaNestedInput
  }

  export type FlujoInstanciaUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    flujo_id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    empleado_id?: NullableIntFieldUpdateOperationsInput | number | null
    estado?: StringFieldUpdateOperationsInput | string
    creado_por?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pasos?: FlujoInstanciaPasoUncheckedUpdateManyWithoutInstanciaNestedInput
  }

  export type FlujoInstanciaCreateManyInput = {
    id?: number
    flujo_id: number
    nombre: string
    empleado_id?: number | null
    estado?: string
    creado_por: number
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type FlujoInstanciaUpdateManyMutationInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    empleado_id?: NullableIntFieldUpdateOperationsInput | number | null
    estado?: StringFieldUpdateOperationsInput | string
    creado_por?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FlujoInstanciaUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    flujo_id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    empleado_id?: NullableIntFieldUpdateOperationsInput | number | null
    estado?: StringFieldUpdateOperationsInput | string
    creado_por?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FlujoInstanciaPasoCreateInput = {
    orden: number
    nombre: string
    descripcion?: string | null
    estado?: string
    completado_por?: number | null
    completado_at?: Date | string | null
    notas?: string | null
    instancia: FlujoInstanciaCreateNestedOneWithoutPasosInput
  }

  export type FlujoInstanciaPasoUncheckedCreateInput = {
    id?: number
    instancia_id: number
    orden: number
    nombre: string
    descripcion?: string | null
    estado?: string
    completado_por?: number | null
    completado_at?: Date | string | null
    notas?: string | null
  }

  export type FlujoInstanciaPasoUpdateInput = {
    orden?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: StringFieldUpdateOperationsInput | string
    completado_por?: NullableIntFieldUpdateOperationsInput | number | null
    completado_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notas?: NullableStringFieldUpdateOperationsInput | string | null
    instancia?: FlujoInstanciaUpdateOneRequiredWithoutPasosNestedInput
  }

  export type FlujoInstanciaPasoUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    instancia_id?: IntFieldUpdateOperationsInput | number
    orden?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: StringFieldUpdateOperationsInput | string
    completado_por?: NullableIntFieldUpdateOperationsInput | number | null
    completado_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notas?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FlujoInstanciaPasoCreateManyInput = {
    id?: number
    instancia_id: number
    orden: number
    nombre: string
    descripcion?: string | null
    estado?: string
    completado_por?: number | null
    completado_at?: Date | string | null
    notas?: string | null
  }

  export type FlujoInstanciaPasoUpdateManyMutationInput = {
    orden?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: StringFieldUpdateOperationsInput | string
    completado_por?: NullableIntFieldUpdateOperationsInput | number | null
    completado_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notas?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FlujoInstanciaPasoUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    instancia_id?: IntFieldUpdateOperationsInput | number
    orden?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: StringFieldUpdateOperationsInput | string
    completado_por?: NullableIntFieldUpdateOperationsInput | number | null
    completado_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notas?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type OKRKeyResultListRelationFilter = {
    every?: OKRKeyResultWhereInput
    some?: OKRKeyResultWhereInput
    none?: OKRKeyResultWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type OKRKeyResultOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OKRObjetivoCountOrderByAggregateInput = {
    id?: SortOrder
    titulo?: SortOrder
    descripcion?: SortOrder
    periodo?: SortOrder
    area?: SortOrder
    responsable_id?: SortOrder
    estado?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type OKRObjetivoAvgOrderByAggregateInput = {
    id?: SortOrder
    responsable_id?: SortOrder
  }

  export type OKRObjetivoMaxOrderByAggregateInput = {
    id?: SortOrder
    titulo?: SortOrder
    descripcion?: SortOrder
    periodo?: SortOrder
    area?: SortOrder
    responsable_id?: SortOrder
    estado?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type OKRObjetivoMinOrderByAggregateInput = {
    id?: SortOrder
    titulo?: SortOrder
    descripcion?: SortOrder
    periodo?: SortOrder
    area?: SortOrder
    responsable_id?: SortOrder
    estado?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type OKRObjetivoSumOrderByAggregateInput = {
    id?: SortOrder
    responsable_id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type OKRObjetivoRelationFilter = {
    is?: OKRObjetivoWhereInput
    isNot?: OKRObjetivoWhereInput
  }

  export type OKRCheckinListRelationFilter = {
    every?: OKRCheckinWhereInput
    some?: OKRCheckinWhereInput
    none?: OKRCheckinWhereInput
  }

  export type OKRCheckinOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OKRKeyResultCountOrderByAggregateInput = {
    id?: SortOrder
    objetivo_id?: SortOrder
    descripcion?: SortOrder
    valor_base?: SortOrder
    valor_target?: SortOrder
    valor_actual?: SortOrder
    tipo?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type OKRKeyResultAvgOrderByAggregateInput = {
    id?: SortOrder
    objetivo_id?: SortOrder
    valor_base?: SortOrder
    valor_target?: SortOrder
    valor_actual?: SortOrder
  }

  export type OKRKeyResultMaxOrderByAggregateInput = {
    id?: SortOrder
    objetivo_id?: SortOrder
    descripcion?: SortOrder
    valor_base?: SortOrder
    valor_target?: SortOrder
    valor_actual?: SortOrder
    tipo?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type OKRKeyResultMinOrderByAggregateInput = {
    id?: SortOrder
    objetivo_id?: SortOrder
    descripcion?: SortOrder
    valor_base?: SortOrder
    valor_target?: SortOrder
    valor_actual?: SortOrder
    tipo?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type OKRKeyResultSumOrderByAggregateInput = {
    id?: SortOrder
    objetivo_id?: SortOrder
    valor_base?: SortOrder
    valor_target?: SortOrder
    valor_actual?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type OKRKeyResultRelationFilter = {
    is?: OKRKeyResultWhereInput
    isNot?: OKRKeyResultWhereInput
  }

  export type OKRCheckinCountOrderByAggregateInput = {
    id?: SortOrder
    keyresult_id?: SortOrder
    valor?: SortOrder
    comentario?: SortOrder
    usuario_id?: SortOrder
    created_at?: SortOrder
  }

  export type OKRCheckinAvgOrderByAggregateInput = {
    id?: SortOrder
    keyresult_id?: SortOrder
    valor?: SortOrder
    usuario_id?: SortOrder
  }

  export type OKRCheckinMaxOrderByAggregateInput = {
    id?: SortOrder
    keyresult_id?: SortOrder
    valor?: SortOrder
    comentario?: SortOrder
    usuario_id?: SortOrder
    created_at?: SortOrder
  }

  export type OKRCheckinMinOrderByAggregateInput = {
    id?: SortOrder
    keyresult_id?: SortOrder
    valor?: SortOrder
    comentario?: SortOrder
    usuario_id?: SortOrder
    created_at?: SortOrder
  }

  export type OKRCheckinSumOrderByAggregateInput = {
    id?: SortOrder
    keyresult_id?: SortOrder
    valor?: SortOrder
    usuario_id?: SortOrder
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type CursoCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    area?: SortOrder
    descripcion?: SortOrder
    estado?: SortOrder
    fecha_lanzamiento?: SortOrder
    brochure_url?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type CursoAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type CursoMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    area?: SortOrder
    descripcion?: SortOrder
    estado?: SortOrder
    fecha_lanzamiento?: SortOrder
    brochure_url?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type CursoMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    area?: SortOrder
    descripcion?: SortOrder
    estado?: SortOrder
    fecha_lanzamiento?: SortOrder
    brochure_url?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type CursoSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type FlujoPasoListRelationFilter = {
    every?: FlujoPasoWhereInput
    some?: FlujoPasoWhereInput
    none?: FlujoPasoWhereInput
  }

  export type FlujoInstanciaListRelationFilter = {
    every?: FlujoInstanciaWhereInput
    some?: FlujoInstanciaWhereInput
    none?: FlujoInstanciaWhereInput
  }

  export type FlujoPasoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FlujoInstanciaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FlujoCountOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
    tipo?: SortOrder
    activo?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type FlujoAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type FlujoMaxOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
    tipo?: SortOrder
    activo?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type FlujoMinOrderByAggregateInput = {
    id?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
    tipo?: SortOrder
    activo?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type FlujoSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type FlujoRelationFilter = {
    is?: FlujoWhereInput
    isNot?: FlujoWhereInput
  }

  export type FlujoPasoCountOrderByAggregateInput = {
    id?: SortOrder
    flujo_id?: SortOrder
    orden?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
    responsable_rol?: SortOrder
  }

  export type FlujoPasoAvgOrderByAggregateInput = {
    id?: SortOrder
    flujo_id?: SortOrder
    orden?: SortOrder
  }

  export type FlujoPasoMaxOrderByAggregateInput = {
    id?: SortOrder
    flujo_id?: SortOrder
    orden?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
    responsable_rol?: SortOrder
  }

  export type FlujoPasoMinOrderByAggregateInput = {
    id?: SortOrder
    flujo_id?: SortOrder
    orden?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
    responsable_rol?: SortOrder
  }

  export type FlujoPasoSumOrderByAggregateInput = {
    id?: SortOrder
    flujo_id?: SortOrder
    orden?: SortOrder
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type FlujoInstanciaPasoListRelationFilter = {
    every?: FlujoInstanciaPasoWhereInput
    some?: FlujoInstanciaPasoWhereInput
    none?: FlujoInstanciaPasoWhereInput
  }

  export type FlujoInstanciaPasoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FlujoInstanciaCountOrderByAggregateInput = {
    id?: SortOrder
    flujo_id?: SortOrder
    nombre?: SortOrder
    empleado_id?: SortOrder
    estado?: SortOrder
    creado_por?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type FlujoInstanciaAvgOrderByAggregateInput = {
    id?: SortOrder
    flujo_id?: SortOrder
    empleado_id?: SortOrder
    creado_por?: SortOrder
  }

  export type FlujoInstanciaMaxOrderByAggregateInput = {
    id?: SortOrder
    flujo_id?: SortOrder
    nombre?: SortOrder
    empleado_id?: SortOrder
    estado?: SortOrder
    creado_por?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type FlujoInstanciaMinOrderByAggregateInput = {
    id?: SortOrder
    flujo_id?: SortOrder
    nombre?: SortOrder
    empleado_id?: SortOrder
    estado?: SortOrder
    creado_por?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type FlujoInstanciaSumOrderByAggregateInput = {
    id?: SortOrder
    flujo_id?: SortOrder
    empleado_id?: SortOrder
    creado_por?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type FlujoInstanciaRelationFilter = {
    is?: FlujoInstanciaWhereInput
    isNot?: FlujoInstanciaWhereInput
  }

  export type FlujoInstanciaPasoCountOrderByAggregateInput = {
    id?: SortOrder
    instancia_id?: SortOrder
    orden?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
    estado?: SortOrder
    completado_por?: SortOrder
    completado_at?: SortOrder
    notas?: SortOrder
  }

  export type FlujoInstanciaPasoAvgOrderByAggregateInput = {
    id?: SortOrder
    instancia_id?: SortOrder
    orden?: SortOrder
    completado_por?: SortOrder
  }

  export type FlujoInstanciaPasoMaxOrderByAggregateInput = {
    id?: SortOrder
    instancia_id?: SortOrder
    orden?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
    estado?: SortOrder
    completado_por?: SortOrder
    completado_at?: SortOrder
    notas?: SortOrder
  }

  export type FlujoInstanciaPasoMinOrderByAggregateInput = {
    id?: SortOrder
    instancia_id?: SortOrder
    orden?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
    estado?: SortOrder
    completado_por?: SortOrder
    completado_at?: SortOrder
    notas?: SortOrder
  }

  export type FlujoInstanciaPasoSumOrderByAggregateInput = {
    id?: SortOrder
    instancia_id?: SortOrder
    orden?: SortOrder
    completado_por?: SortOrder
  }

  export type OKRKeyResultCreateNestedManyWithoutObjetivoInput = {
    create?: XOR<OKRKeyResultCreateWithoutObjetivoInput, OKRKeyResultUncheckedCreateWithoutObjetivoInput> | OKRKeyResultCreateWithoutObjetivoInput[] | OKRKeyResultUncheckedCreateWithoutObjetivoInput[]
    connectOrCreate?: OKRKeyResultCreateOrConnectWithoutObjetivoInput | OKRKeyResultCreateOrConnectWithoutObjetivoInput[]
    createMany?: OKRKeyResultCreateManyObjetivoInputEnvelope
    connect?: OKRKeyResultWhereUniqueInput | OKRKeyResultWhereUniqueInput[]
  }

  export type OKRKeyResultUncheckedCreateNestedManyWithoutObjetivoInput = {
    create?: XOR<OKRKeyResultCreateWithoutObjetivoInput, OKRKeyResultUncheckedCreateWithoutObjetivoInput> | OKRKeyResultCreateWithoutObjetivoInput[] | OKRKeyResultUncheckedCreateWithoutObjetivoInput[]
    connectOrCreate?: OKRKeyResultCreateOrConnectWithoutObjetivoInput | OKRKeyResultCreateOrConnectWithoutObjetivoInput[]
    createMany?: OKRKeyResultCreateManyObjetivoInputEnvelope
    connect?: OKRKeyResultWhereUniqueInput | OKRKeyResultWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type OKRKeyResultUpdateManyWithoutObjetivoNestedInput = {
    create?: XOR<OKRKeyResultCreateWithoutObjetivoInput, OKRKeyResultUncheckedCreateWithoutObjetivoInput> | OKRKeyResultCreateWithoutObjetivoInput[] | OKRKeyResultUncheckedCreateWithoutObjetivoInput[]
    connectOrCreate?: OKRKeyResultCreateOrConnectWithoutObjetivoInput | OKRKeyResultCreateOrConnectWithoutObjetivoInput[]
    upsert?: OKRKeyResultUpsertWithWhereUniqueWithoutObjetivoInput | OKRKeyResultUpsertWithWhereUniqueWithoutObjetivoInput[]
    createMany?: OKRKeyResultCreateManyObjetivoInputEnvelope
    set?: OKRKeyResultWhereUniqueInput | OKRKeyResultWhereUniqueInput[]
    disconnect?: OKRKeyResultWhereUniqueInput | OKRKeyResultWhereUniqueInput[]
    delete?: OKRKeyResultWhereUniqueInput | OKRKeyResultWhereUniqueInput[]
    connect?: OKRKeyResultWhereUniqueInput | OKRKeyResultWhereUniqueInput[]
    update?: OKRKeyResultUpdateWithWhereUniqueWithoutObjetivoInput | OKRKeyResultUpdateWithWhereUniqueWithoutObjetivoInput[]
    updateMany?: OKRKeyResultUpdateManyWithWhereWithoutObjetivoInput | OKRKeyResultUpdateManyWithWhereWithoutObjetivoInput[]
    deleteMany?: OKRKeyResultScalarWhereInput | OKRKeyResultScalarWhereInput[]
  }

  export type OKRKeyResultUncheckedUpdateManyWithoutObjetivoNestedInput = {
    create?: XOR<OKRKeyResultCreateWithoutObjetivoInput, OKRKeyResultUncheckedCreateWithoutObjetivoInput> | OKRKeyResultCreateWithoutObjetivoInput[] | OKRKeyResultUncheckedCreateWithoutObjetivoInput[]
    connectOrCreate?: OKRKeyResultCreateOrConnectWithoutObjetivoInput | OKRKeyResultCreateOrConnectWithoutObjetivoInput[]
    upsert?: OKRKeyResultUpsertWithWhereUniqueWithoutObjetivoInput | OKRKeyResultUpsertWithWhereUniqueWithoutObjetivoInput[]
    createMany?: OKRKeyResultCreateManyObjetivoInputEnvelope
    set?: OKRKeyResultWhereUniqueInput | OKRKeyResultWhereUniqueInput[]
    disconnect?: OKRKeyResultWhereUniqueInput | OKRKeyResultWhereUniqueInput[]
    delete?: OKRKeyResultWhereUniqueInput | OKRKeyResultWhereUniqueInput[]
    connect?: OKRKeyResultWhereUniqueInput | OKRKeyResultWhereUniqueInput[]
    update?: OKRKeyResultUpdateWithWhereUniqueWithoutObjetivoInput | OKRKeyResultUpdateWithWhereUniqueWithoutObjetivoInput[]
    updateMany?: OKRKeyResultUpdateManyWithWhereWithoutObjetivoInput | OKRKeyResultUpdateManyWithWhereWithoutObjetivoInput[]
    deleteMany?: OKRKeyResultScalarWhereInput | OKRKeyResultScalarWhereInput[]
  }

  export type OKRObjetivoCreateNestedOneWithoutKeyresultsInput = {
    create?: XOR<OKRObjetivoCreateWithoutKeyresultsInput, OKRObjetivoUncheckedCreateWithoutKeyresultsInput>
    connectOrCreate?: OKRObjetivoCreateOrConnectWithoutKeyresultsInput
    connect?: OKRObjetivoWhereUniqueInput
  }

  export type OKRCheckinCreateNestedManyWithoutKeyresultInput = {
    create?: XOR<OKRCheckinCreateWithoutKeyresultInput, OKRCheckinUncheckedCreateWithoutKeyresultInput> | OKRCheckinCreateWithoutKeyresultInput[] | OKRCheckinUncheckedCreateWithoutKeyresultInput[]
    connectOrCreate?: OKRCheckinCreateOrConnectWithoutKeyresultInput | OKRCheckinCreateOrConnectWithoutKeyresultInput[]
    createMany?: OKRCheckinCreateManyKeyresultInputEnvelope
    connect?: OKRCheckinWhereUniqueInput | OKRCheckinWhereUniqueInput[]
  }

  export type OKRCheckinUncheckedCreateNestedManyWithoutKeyresultInput = {
    create?: XOR<OKRCheckinCreateWithoutKeyresultInput, OKRCheckinUncheckedCreateWithoutKeyresultInput> | OKRCheckinCreateWithoutKeyresultInput[] | OKRCheckinUncheckedCreateWithoutKeyresultInput[]
    connectOrCreate?: OKRCheckinCreateOrConnectWithoutKeyresultInput | OKRCheckinCreateOrConnectWithoutKeyresultInput[]
    createMany?: OKRCheckinCreateManyKeyresultInputEnvelope
    connect?: OKRCheckinWhereUniqueInput | OKRCheckinWhereUniqueInput[]
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type OKRObjetivoUpdateOneRequiredWithoutKeyresultsNestedInput = {
    create?: XOR<OKRObjetivoCreateWithoutKeyresultsInput, OKRObjetivoUncheckedCreateWithoutKeyresultsInput>
    connectOrCreate?: OKRObjetivoCreateOrConnectWithoutKeyresultsInput
    upsert?: OKRObjetivoUpsertWithoutKeyresultsInput
    connect?: OKRObjetivoWhereUniqueInput
    update?: XOR<XOR<OKRObjetivoUpdateToOneWithWhereWithoutKeyresultsInput, OKRObjetivoUpdateWithoutKeyresultsInput>, OKRObjetivoUncheckedUpdateWithoutKeyresultsInput>
  }

  export type OKRCheckinUpdateManyWithoutKeyresultNestedInput = {
    create?: XOR<OKRCheckinCreateWithoutKeyresultInput, OKRCheckinUncheckedCreateWithoutKeyresultInput> | OKRCheckinCreateWithoutKeyresultInput[] | OKRCheckinUncheckedCreateWithoutKeyresultInput[]
    connectOrCreate?: OKRCheckinCreateOrConnectWithoutKeyresultInput | OKRCheckinCreateOrConnectWithoutKeyresultInput[]
    upsert?: OKRCheckinUpsertWithWhereUniqueWithoutKeyresultInput | OKRCheckinUpsertWithWhereUniqueWithoutKeyresultInput[]
    createMany?: OKRCheckinCreateManyKeyresultInputEnvelope
    set?: OKRCheckinWhereUniqueInput | OKRCheckinWhereUniqueInput[]
    disconnect?: OKRCheckinWhereUniqueInput | OKRCheckinWhereUniqueInput[]
    delete?: OKRCheckinWhereUniqueInput | OKRCheckinWhereUniqueInput[]
    connect?: OKRCheckinWhereUniqueInput | OKRCheckinWhereUniqueInput[]
    update?: OKRCheckinUpdateWithWhereUniqueWithoutKeyresultInput | OKRCheckinUpdateWithWhereUniqueWithoutKeyresultInput[]
    updateMany?: OKRCheckinUpdateManyWithWhereWithoutKeyresultInput | OKRCheckinUpdateManyWithWhereWithoutKeyresultInput[]
    deleteMany?: OKRCheckinScalarWhereInput | OKRCheckinScalarWhereInput[]
  }

  export type OKRCheckinUncheckedUpdateManyWithoutKeyresultNestedInput = {
    create?: XOR<OKRCheckinCreateWithoutKeyresultInput, OKRCheckinUncheckedCreateWithoutKeyresultInput> | OKRCheckinCreateWithoutKeyresultInput[] | OKRCheckinUncheckedCreateWithoutKeyresultInput[]
    connectOrCreate?: OKRCheckinCreateOrConnectWithoutKeyresultInput | OKRCheckinCreateOrConnectWithoutKeyresultInput[]
    upsert?: OKRCheckinUpsertWithWhereUniqueWithoutKeyresultInput | OKRCheckinUpsertWithWhereUniqueWithoutKeyresultInput[]
    createMany?: OKRCheckinCreateManyKeyresultInputEnvelope
    set?: OKRCheckinWhereUniqueInput | OKRCheckinWhereUniqueInput[]
    disconnect?: OKRCheckinWhereUniqueInput | OKRCheckinWhereUniqueInput[]
    delete?: OKRCheckinWhereUniqueInput | OKRCheckinWhereUniqueInput[]
    connect?: OKRCheckinWhereUniqueInput | OKRCheckinWhereUniqueInput[]
    update?: OKRCheckinUpdateWithWhereUniqueWithoutKeyresultInput | OKRCheckinUpdateWithWhereUniqueWithoutKeyresultInput[]
    updateMany?: OKRCheckinUpdateManyWithWhereWithoutKeyresultInput | OKRCheckinUpdateManyWithWhereWithoutKeyresultInput[]
    deleteMany?: OKRCheckinScalarWhereInput | OKRCheckinScalarWhereInput[]
  }

  export type OKRKeyResultCreateNestedOneWithoutCheckinsInput = {
    create?: XOR<OKRKeyResultCreateWithoutCheckinsInput, OKRKeyResultUncheckedCreateWithoutCheckinsInput>
    connectOrCreate?: OKRKeyResultCreateOrConnectWithoutCheckinsInput
    connect?: OKRKeyResultWhereUniqueInput
  }

  export type OKRKeyResultUpdateOneRequiredWithoutCheckinsNestedInput = {
    create?: XOR<OKRKeyResultCreateWithoutCheckinsInput, OKRKeyResultUncheckedCreateWithoutCheckinsInput>
    connectOrCreate?: OKRKeyResultCreateOrConnectWithoutCheckinsInput
    upsert?: OKRKeyResultUpsertWithoutCheckinsInput
    connect?: OKRKeyResultWhereUniqueInput
    update?: XOR<XOR<OKRKeyResultUpdateToOneWithWhereWithoutCheckinsInput, OKRKeyResultUpdateWithoutCheckinsInput>, OKRKeyResultUncheckedUpdateWithoutCheckinsInput>
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type FlujoPasoCreateNestedManyWithoutFlujoInput = {
    create?: XOR<FlujoPasoCreateWithoutFlujoInput, FlujoPasoUncheckedCreateWithoutFlujoInput> | FlujoPasoCreateWithoutFlujoInput[] | FlujoPasoUncheckedCreateWithoutFlujoInput[]
    connectOrCreate?: FlujoPasoCreateOrConnectWithoutFlujoInput | FlujoPasoCreateOrConnectWithoutFlujoInput[]
    createMany?: FlujoPasoCreateManyFlujoInputEnvelope
    connect?: FlujoPasoWhereUniqueInput | FlujoPasoWhereUniqueInput[]
  }

  export type FlujoInstanciaCreateNestedManyWithoutFlujoInput = {
    create?: XOR<FlujoInstanciaCreateWithoutFlujoInput, FlujoInstanciaUncheckedCreateWithoutFlujoInput> | FlujoInstanciaCreateWithoutFlujoInput[] | FlujoInstanciaUncheckedCreateWithoutFlujoInput[]
    connectOrCreate?: FlujoInstanciaCreateOrConnectWithoutFlujoInput | FlujoInstanciaCreateOrConnectWithoutFlujoInput[]
    createMany?: FlujoInstanciaCreateManyFlujoInputEnvelope
    connect?: FlujoInstanciaWhereUniqueInput | FlujoInstanciaWhereUniqueInput[]
  }

  export type FlujoPasoUncheckedCreateNestedManyWithoutFlujoInput = {
    create?: XOR<FlujoPasoCreateWithoutFlujoInput, FlujoPasoUncheckedCreateWithoutFlujoInput> | FlujoPasoCreateWithoutFlujoInput[] | FlujoPasoUncheckedCreateWithoutFlujoInput[]
    connectOrCreate?: FlujoPasoCreateOrConnectWithoutFlujoInput | FlujoPasoCreateOrConnectWithoutFlujoInput[]
    createMany?: FlujoPasoCreateManyFlujoInputEnvelope
    connect?: FlujoPasoWhereUniqueInput | FlujoPasoWhereUniqueInput[]
  }

  export type FlujoInstanciaUncheckedCreateNestedManyWithoutFlujoInput = {
    create?: XOR<FlujoInstanciaCreateWithoutFlujoInput, FlujoInstanciaUncheckedCreateWithoutFlujoInput> | FlujoInstanciaCreateWithoutFlujoInput[] | FlujoInstanciaUncheckedCreateWithoutFlujoInput[]
    connectOrCreate?: FlujoInstanciaCreateOrConnectWithoutFlujoInput | FlujoInstanciaCreateOrConnectWithoutFlujoInput[]
    createMany?: FlujoInstanciaCreateManyFlujoInputEnvelope
    connect?: FlujoInstanciaWhereUniqueInput | FlujoInstanciaWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type FlujoPasoUpdateManyWithoutFlujoNestedInput = {
    create?: XOR<FlujoPasoCreateWithoutFlujoInput, FlujoPasoUncheckedCreateWithoutFlujoInput> | FlujoPasoCreateWithoutFlujoInput[] | FlujoPasoUncheckedCreateWithoutFlujoInput[]
    connectOrCreate?: FlujoPasoCreateOrConnectWithoutFlujoInput | FlujoPasoCreateOrConnectWithoutFlujoInput[]
    upsert?: FlujoPasoUpsertWithWhereUniqueWithoutFlujoInput | FlujoPasoUpsertWithWhereUniqueWithoutFlujoInput[]
    createMany?: FlujoPasoCreateManyFlujoInputEnvelope
    set?: FlujoPasoWhereUniqueInput | FlujoPasoWhereUniqueInput[]
    disconnect?: FlujoPasoWhereUniqueInput | FlujoPasoWhereUniqueInput[]
    delete?: FlujoPasoWhereUniqueInput | FlujoPasoWhereUniqueInput[]
    connect?: FlujoPasoWhereUniqueInput | FlujoPasoWhereUniqueInput[]
    update?: FlujoPasoUpdateWithWhereUniqueWithoutFlujoInput | FlujoPasoUpdateWithWhereUniqueWithoutFlujoInput[]
    updateMany?: FlujoPasoUpdateManyWithWhereWithoutFlujoInput | FlujoPasoUpdateManyWithWhereWithoutFlujoInput[]
    deleteMany?: FlujoPasoScalarWhereInput | FlujoPasoScalarWhereInput[]
  }

  export type FlujoInstanciaUpdateManyWithoutFlujoNestedInput = {
    create?: XOR<FlujoInstanciaCreateWithoutFlujoInput, FlujoInstanciaUncheckedCreateWithoutFlujoInput> | FlujoInstanciaCreateWithoutFlujoInput[] | FlujoInstanciaUncheckedCreateWithoutFlujoInput[]
    connectOrCreate?: FlujoInstanciaCreateOrConnectWithoutFlujoInput | FlujoInstanciaCreateOrConnectWithoutFlujoInput[]
    upsert?: FlujoInstanciaUpsertWithWhereUniqueWithoutFlujoInput | FlujoInstanciaUpsertWithWhereUniqueWithoutFlujoInput[]
    createMany?: FlujoInstanciaCreateManyFlujoInputEnvelope
    set?: FlujoInstanciaWhereUniqueInput | FlujoInstanciaWhereUniqueInput[]
    disconnect?: FlujoInstanciaWhereUniqueInput | FlujoInstanciaWhereUniqueInput[]
    delete?: FlujoInstanciaWhereUniqueInput | FlujoInstanciaWhereUniqueInput[]
    connect?: FlujoInstanciaWhereUniqueInput | FlujoInstanciaWhereUniqueInput[]
    update?: FlujoInstanciaUpdateWithWhereUniqueWithoutFlujoInput | FlujoInstanciaUpdateWithWhereUniqueWithoutFlujoInput[]
    updateMany?: FlujoInstanciaUpdateManyWithWhereWithoutFlujoInput | FlujoInstanciaUpdateManyWithWhereWithoutFlujoInput[]
    deleteMany?: FlujoInstanciaScalarWhereInput | FlujoInstanciaScalarWhereInput[]
  }

  export type FlujoPasoUncheckedUpdateManyWithoutFlujoNestedInput = {
    create?: XOR<FlujoPasoCreateWithoutFlujoInput, FlujoPasoUncheckedCreateWithoutFlujoInput> | FlujoPasoCreateWithoutFlujoInput[] | FlujoPasoUncheckedCreateWithoutFlujoInput[]
    connectOrCreate?: FlujoPasoCreateOrConnectWithoutFlujoInput | FlujoPasoCreateOrConnectWithoutFlujoInput[]
    upsert?: FlujoPasoUpsertWithWhereUniqueWithoutFlujoInput | FlujoPasoUpsertWithWhereUniqueWithoutFlujoInput[]
    createMany?: FlujoPasoCreateManyFlujoInputEnvelope
    set?: FlujoPasoWhereUniqueInput | FlujoPasoWhereUniqueInput[]
    disconnect?: FlujoPasoWhereUniqueInput | FlujoPasoWhereUniqueInput[]
    delete?: FlujoPasoWhereUniqueInput | FlujoPasoWhereUniqueInput[]
    connect?: FlujoPasoWhereUniqueInput | FlujoPasoWhereUniqueInput[]
    update?: FlujoPasoUpdateWithWhereUniqueWithoutFlujoInput | FlujoPasoUpdateWithWhereUniqueWithoutFlujoInput[]
    updateMany?: FlujoPasoUpdateManyWithWhereWithoutFlujoInput | FlujoPasoUpdateManyWithWhereWithoutFlujoInput[]
    deleteMany?: FlujoPasoScalarWhereInput | FlujoPasoScalarWhereInput[]
  }

  export type FlujoInstanciaUncheckedUpdateManyWithoutFlujoNestedInput = {
    create?: XOR<FlujoInstanciaCreateWithoutFlujoInput, FlujoInstanciaUncheckedCreateWithoutFlujoInput> | FlujoInstanciaCreateWithoutFlujoInput[] | FlujoInstanciaUncheckedCreateWithoutFlujoInput[]
    connectOrCreate?: FlujoInstanciaCreateOrConnectWithoutFlujoInput | FlujoInstanciaCreateOrConnectWithoutFlujoInput[]
    upsert?: FlujoInstanciaUpsertWithWhereUniqueWithoutFlujoInput | FlujoInstanciaUpsertWithWhereUniqueWithoutFlujoInput[]
    createMany?: FlujoInstanciaCreateManyFlujoInputEnvelope
    set?: FlujoInstanciaWhereUniqueInput | FlujoInstanciaWhereUniqueInput[]
    disconnect?: FlujoInstanciaWhereUniqueInput | FlujoInstanciaWhereUniqueInput[]
    delete?: FlujoInstanciaWhereUniqueInput | FlujoInstanciaWhereUniqueInput[]
    connect?: FlujoInstanciaWhereUniqueInput | FlujoInstanciaWhereUniqueInput[]
    update?: FlujoInstanciaUpdateWithWhereUniqueWithoutFlujoInput | FlujoInstanciaUpdateWithWhereUniqueWithoutFlujoInput[]
    updateMany?: FlujoInstanciaUpdateManyWithWhereWithoutFlujoInput | FlujoInstanciaUpdateManyWithWhereWithoutFlujoInput[]
    deleteMany?: FlujoInstanciaScalarWhereInput | FlujoInstanciaScalarWhereInput[]
  }

  export type FlujoCreateNestedOneWithoutPasosInput = {
    create?: XOR<FlujoCreateWithoutPasosInput, FlujoUncheckedCreateWithoutPasosInput>
    connectOrCreate?: FlujoCreateOrConnectWithoutPasosInput
    connect?: FlujoWhereUniqueInput
  }

  export type FlujoUpdateOneRequiredWithoutPasosNestedInput = {
    create?: XOR<FlujoCreateWithoutPasosInput, FlujoUncheckedCreateWithoutPasosInput>
    connectOrCreate?: FlujoCreateOrConnectWithoutPasosInput
    upsert?: FlujoUpsertWithoutPasosInput
    connect?: FlujoWhereUniqueInput
    update?: XOR<XOR<FlujoUpdateToOneWithWhereWithoutPasosInput, FlujoUpdateWithoutPasosInput>, FlujoUncheckedUpdateWithoutPasosInput>
  }

  export type FlujoCreateNestedOneWithoutInstanciasInput = {
    create?: XOR<FlujoCreateWithoutInstanciasInput, FlujoUncheckedCreateWithoutInstanciasInput>
    connectOrCreate?: FlujoCreateOrConnectWithoutInstanciasInput
    connect?: FlujoWhereUniqueInput
  }

  export type FlujoInstanciaPasoCreateNestedManyWithoutInstanciaInput = {
    create?: XOR<FlujoInstanciaPasoCreateWithoutInstanciaInput, FlujoInstanciaPasoUncheckedCreateWithoutInstanciaInput> | FlujoInstanciaPasoCreateWithoutInstanciaInput[] | FlujoInstanciaPasoUncheckedCreateWithoutInstanciaInput[]
    connectOrCreate?: FlujoInstanciaPasoCreateOrConnectWithoutInstanciaInput | FlujoInstanciaPasoCreateOrConnectWithoutInstanciaInput[]
    createMany?: FlujoInstanciaPasoCreateManyInstanciaInputEnvelope
    connect?: FlujoInstanciaPasoWhereUniqueInput | FlujoInstanciaPasoWhereUniqueInput[]
  }

  export type FlujoInstanciaPasoUncheckedCreateNestedManyWithoutInstanciaInput = {
    create?: XOR<FlujoInstanciaPasoCreateWithoutInstanciaInput, FlujoInstanciaPasoUncheckedCreateWithoutInstanciaInput> | FlujoInstanciaPasoCreateWithoutInstanciaInput[] | FlujoInstanciaPasoUncheckedCreateWithoutInstanciaInput[]
    connectOrCreate?: FlujoInstanciaPasoCreateOrConnectWithoutInstanciaInput | FlujoInstanciaPasoCreateOrConnectWithoutInstanciaInput[]
    createMany?: FlujoInstanciaPasoCreateManyInstanciaInputEnvelope
    connect?: FlujoInstanciaPasoWhereUniqueInput | FlujoInstanciaPasoWhereUniqueInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type FlujoUpdateOneRequiredWithoutInstanciasNestedInput = {
    create?: XOR<FlujoCreateWithoutInstanciasInput, FlujoUncheckedCreateWithoutInstanciasInput>
    connectOrCreate?: FlujoCreateOrConnectWithoutInstanciasInput
    upsert?: FlujoUpsertWithoutInstanciasInput
    connect?: FlujoWhereUniqueInput
    update?: XOR<XOR<FlujoUpdateToOneWithWhereWithoutInstanciasInput, FlujoUpdateWithoutInstanciasInput>, FlujoUncheckedUpdateWithoutInstanciasInput>
  }

  export type FlujoInstanciaPasoUpdateManyWithoutInstanciaNestedInput = {
    create?: XOR<FlujoInstanciaPasoCreateWithoutInstanciaInput, FlujoInstanciaPasoUncheckedCreateWithoutInstanciaInput> | FlujoInstanciaPasoCreateWithoutInstanciaInput[] | FlujoInstanciaPasoUncheckedCreateWithoutInstanciaInput[]
    connectOrCreate?: FlujoInstanciaPasoCreateOrConnectWithoutInstanciaInput | FlujoInstanciaPasoCreateOrConnectWithoutInstanciaInput[]
    upsert?: FlujoInstanciaPasoUpsertWithWhereUniqueWithoutInstanciaInput | FlujoInstanciaPasoUpsertWithWhereUniqueWithoutInstanciaInput[]
    createMany?: FlujoInstanciaPasoCreateManyInstanciaInputEnvelope
    set?: FlujoInstanciaPasoWhereUniqueInput | FlujoInstanciaPasoWhereUniqueInput[]
    disconnect?: FlujoInstanciaPasoWhereUniqueInput | FlujoInstanciaPasoWhereUniqueInput[]
    delete?: FlujoInstanciaPasoWhereUniqueInput | FlujoInstanciaPasoWhereUniqueInput[]
    connect?: FlujoInstanciaPasoWhereUniqueInput | FlujoInstanciaPasoWhereUniqueInput[]
    update?: FlujoInstanciaPasoUpdateWithWhereUniqueWithoutInstanciaInput | FlujoInstanciaPasoUpdateWithWhereUniqueWithoutInstanciaInput[]
    updateMany?: FlujoInstanciaPasoUpdateManyWithWhereWithoutInstanciaInput | FlujoInstanciaPasoUpdateManyWithWhereWithoutInstanciaInput[]
    deleteMany?: FlujoInstanciaPasoScalarWhereInput | FlujoInstanciaPasoScalarWhereInput[]
  }

  export type FlujoInstanciaPasoUncheckedUpdateManyWithoutInstanciaNestedInput = {
    create?: XOR<FlujoInstanciaPasoCreateWithoutInstanciaInput, FlujoInstanciaPasoUncheckedCreateWithoutInstanciaInput> | FlujoInstanciaPasoCreateWithoutInstanciaInput[] | FlujoInstanciaPasoUncheckedCreateWithoutInstanciaInput[]
    connectOrCreate?: FlujoInstanciaPasoCreateOrConnectWithoutInstanciaInput | FlujoInstanciaPasoCreateOrConnectWithoutInstanciaInput[]
    upsert?: FlujoInstanciaPasoUpsertWithWhereUniqueWithoutInstanciaInput | FlujoInstanciaPasoUpsertWithWhereUniqueWithoutInstanciaInput[]
    createMany?: FlujoInstanciaPasoCreateManyInstanciaInputEnvelope
    set?: FlujoInstanciaPasoWhereUniqueInput | FlujoInstanciaPasoWhereUniqueInput[]
    disconnect?: FlujoInstanciaPasoWhereUniqueInput | FlujoInstanciaPasoWhereUniqueInput[]
    delete?: FlujoInstanciaPasoWhereUniqueInput | FlujoInstanciaPasoWhereUniqueInput[]
    connect?: FlujoInstanciaPasoWhereUniqueInput | FlujoInstanciaPasoWhereUniqueInput[]
    update?: FlujoInstanciaPasoUpdateWithWhereUniqueWithoutInstanciaInput | FlujoInstanciaPasoUpdateWithWhereUniqueWithoutInstanciaInput[]
    updateMany?: FlujoInstanciaPasoUpdateManyWithWhereWithoutInstanciaInput | FlujoInstanciaPasoUpdateManyWithWhereWithoutInstanciaInput[]
    deleteMany?: FlujoInstanciaPasoScalarWhereInput | FlujoInstanciaPasoScalarWhereInput[]
  }

  export type FlujoInstanciaCreateNestedOneWithoutPasosInput = {
    create?: XOR<FlujoInstanciaCreateWithoutPasosInput, FlujoInstanciaUncheckedCreateWithoutPasosInput>
    connectOrCreate?: FlujoInstanciaCreateOrConnectWithoutPasosInput
    connect?: FlujoInstanciaWhereUniqueInput
  }

  export type FlujoInstanciaUpdateOneRequiredWithoutPasosNestedInput = {
    create?: XOR<FlujoInstanciaCreateWithoutPasosInput, FlujoInstanciaUncheckedCreateWithoutPasosInput>
    connectOrCreate?: FlujoInstanciaCreateOrConnectWithoutPasosInput
    upsert?: FlujoInstanciaUpsertWithoutPasosInput
    connect?: FlujoInstanciaWhereUniqueInput
    update?: XOR<XOR<FlujoInstanciaUpdateToOneWithWhereWithoutPasosInput, FlujoInstanciaUpdateWithoutPasosInput>, FlujoInstanciaUncheckedUpdateWithoutPasosInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type OKRKeyResultCreateWithoutObjetivoInput = {
    descripcion: string
    valor_base?: number
    valor_target: number
    valor_actual?: number
    tipo?: string
    created_at?: Date | string
    updated_at?: Date | string
    checkins?: OKRCheckinCreateNestedManyWithoutKeyresultInput
  }

  export type OKRKeyResultUncheckedCreateWithoutObjetivoInput = {
    id?: number
    descripcion: string
    valor_base?: number
    valor_target: number
    valor_actual?: number
    tipo?: string
    created_at?: Date | string
    updated_at?: Date | string
    checkins?: OKRCheckinUncheckedCreateNestedManyWithoutKeyresultInput
  }

  export type OKRKeyResultCreateOrConnectWithoutObjetivoInput = {
    where: OKRKeyResultWhereUniqueInput
    create: XOR<OKRKeyResultCreateWithoutObjetivoInput, OKRKeyResultUncheckedCreateWithoutObjetivoInput>
  }

  export type OKRKeyResultCreateManyObjetivoInputEnvelope = {
    data: OKRKeyResultCreateManyObjetivoInput | OKRKeyResultCreateManyObjetivoInput[]
  }

  export type OKRKeyResultUpsertWithWhereUniqueWithoutObjetivoInput = {
    where: OKRKeyResultWhereUniqueInput
    update: XOR<OKRKeyResultUpdateWithoutObjetivoInput, OKRKeyResultUncheckedUpdateWithoutObjetivoInput>
    create: XOR<OKRKeyResultCreateWithoutObjetivoInput, OKRKeyResultUncheckedCreateWithoutObjetivoInput>
  }

  export type OKRKeyResultUpdateWithWhereUniqueWithoutObjetivoInput = {
    where: OKRKeyResultWhereUniqueInput
    data: XOR<OKRKeyResultUpdateWithoutObjetivoInput, OKRKeyResultUncheckedUpdateWithoutObjetivoInput>
  }

  export type OKRKeyResultUpdateManyWithWhereWithoutObjetivoInput = {
    where: OKRKeyResultScalarWhereInput
    data: XOR<OKRKeyResultUpdateManyMutationInput, OKRKeyResultUncheckedUpdateManyWithoutObjetivoInput>
  }

  export type OKRKeyResultScalarWhereInput = {
    AND?: OKRKeyResultScalarWhereInput | OKRKeyResultScalarWhereInput[]
    OR?: OKRKeyResultScalarWhereInput[]
    NOT?: OKRKeyResultScalarWhereInput | OKRKeyResultScalarWhereInput[]
    id?: IntFilter<"OKRKeyResult"> | number
    objetivo_id?: IntFilter<"OKRKeyResult"> | number
    descripcion?: StringFilter<"OKRKeyResult"> | string
    valor_base?: FloatFilter<"OKRKeyResult"> | number
    valor_target?: FloatFilter<"OKRKeyResult"> | number
    valor_actual?: FloatFilter<"OKRKeyResult"> | number
    tipo?: StringFilter<"OKRKeyResult"> | string
    created_at?: DateTimeFilter<"OKRKeyResult"> | Date | string
    updated_at?: DateTimeFilter<"OKRKeyResult"> | Date | string
  }

  export type OKRObjetivoCreateWithoutKeyresultsInput = {
    titulo: string
    descripcion?: string | null
    periodo: string
    area: string
    responsable_id: number
    estado?: string
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type OKRObjetivoUncheckedCreateWithoutKeyresultsInput = {
    id?: number
    titulo: string
    descripcion?: string | null
    periodo: string
    area: string
    responsable_id: number
    estado?: string
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type OKRObjetivoCreateOrConnectWithoutKeyresultsInput = {
    where: OKRObjetivoWhereUniqueInput
    create: XOR<OKRObjetivoCreateWithoutKeyresultsInput, OKRObjetivoUncheckedCreateWithoutKeyresultsInput>
  }

  export type OKRCheckinCreateWithoutKeyresultInput = {
    valor: number
    comentario?: string | null
    usuario_id: number
    created_at?: Date | string
  }

  export type OKRCheckinUncheckedCreateWithoutKeyresultInput = {
    id?: number
    valor: number
    comentario?: string | null
    usuario_id: number
    created_at?: Date | string
  }

  export type OKRCheckinCreateOrConnectWithoutKeyresultInput = {
    where: OKRCheckinWhereUniqueInput
    create: XOR<OKRCheckinCreateWithoutKeyresultInput, OKRCheckinUncheckedCreateWithoutKeyresultInput>
  }

  export type OKRCheckinCreateManyKeyresultInputEnvelope = {
    data: OKRCheckinCreateManyKeyresultInput | OKRCheckinCreateManyKeyresultInput[]
  }

  export type OKRObjetivoUpsertWithoutKeyresultsInput = {
    update: XOR<OKRObjetivoUpdateWithoutKeyresultsInput, OKRObjetivoUncheckedUpdateWithoutKeyresultsInput>
    create: XOR<OKRObjetivoCreateWithoutKeyresultsInput, OKRObjetivoUncheckedCreateWithoutKeyresultsInput>
    where?: OKRObjetivoWhereInput
  }

  export type OKRObjetivoUpdateToOneWithWhereWithoutKeyresultsInput = {
    where?: OKRObjetivoWhereInput
    data: XOR<OKRObjetivoUpdateWithoutKeyresultsInput, OKRObjetivoUncheckedUpdateWithoutKeyresultsInput>
  }

  export type OKRObjetivoUpdateWithoutKeyresultsInput = {
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    periodo?: StringFieldUpdateOperationsInput | string
    area?: StringFieldUpdateOperationsInput | string
    responsable_id?: IntFieldUpdateOperationsInput | number
    estado?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OKRObjetivoUncheckedUpdateWithoutKeyresultsInput = {
    id?: IntFieldUpdateOperationsInput | number
    titulo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    periodo?: StringFieldUpdateOperationsInput | string
    area?: StringFieldUpdateOperationsInput | string
    responsable_id?: IntFieldUpdateOperationsInput | number
    estado?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OKRCheckinUpsertWithWhereUniqueWithoutKeyresultInput = {
    where: OKRCheckinWhereUniqueInput
    update: XOR<OKRCheckinUpdateWithoutKeyresultInput, OKRCheckinUncheckedUpdateWithoutKeyresultInput>
    create: XOR<OKRCheckinCreateWithoutKeyresultInput, OKRCheckinUncheckedCreateWithoutKeyresultInput>
  }

  export type OKRCheckinUpdateWithWhereUniqueWithoutKeyresultInput = {
    where: OKRCheckinWhereUniqueInput
    data: XOR<OKRCheckinUpdateWithoutKeyresultInput, OKRCheckinUncheckedUpdateWithoutKeyresultInput>
  }

  export type OKRCheckinUpdateManyWithWhereWithoutKeyresultInput = {
    where: OKRCheckinScalarWhereInput
    data: XOR<OKRCheckinUpdateManyMutationInput, OKRCheckinUncheckedUpdateManyWithoutKeyresultInput>
  }

  export type OKRCheckinScalarWhereInput = {
    AND?: OKRCheckinScalarWhereInput | OKRCheckinScalarWhereInput[]
    OR?: OKRCheckinScalarWhereInput[]
    NOT?: OKRCheckinScalarWhereInput | OKRCheckinScalarWhereInput[]
    id?: IntFilter<"OKRCheckin"> | number
    keyresult_id?: IntFilter<"OKRCheckin"> | number
    valor?: FloatFilter<"OKRCheckin"> | number
    comentario?: StringNullableFilter<"OKRCheckin"> | string | null
    usuario_id?: IntFilter<"OKRCheckin"> | number
    created_at?: DateTimeFilter<"OKRCheckin"> | Date | string
  }

  export type OKRKeyResultCreateWithoutCheckinsInput = {
    descripcion: string
    valor_base?: number
    valor_target: number
    valor_actual?: number
    tipo?: string
    created_at?: Date | string
    updated_at?: Date | string
    objetivo: OKRObjetivoCreateNestedOneWithoutKeyresultsInput
  }

  export type OKRKeyResultUncheckedCreateWithoutCheckinsInput = {
    id?: number
    objetivo_id: number
    descripcion: string
    valor_base?: number
    valor_target: number
    valor_actual?: number
    tipo?: string
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type OKRKeyResultCreateOrConnectWithoutCheckinsInput = {
    where: OKRKeyResultWhereUniqueInput
    create: XOR<OKRKeyResultCreateWithoutCheckinsInput, OKRKeyResultUncheckedCreateWithoutCheckinsInput>
  }

  export type OKRKeyResultUpsertWithoutCheckinsInput = {
    update: XOR<OKRKeyResultUpdateWithoutCheckinsInput, OKRKeyResultUncheckedUpdateWithoutCheckinsInput>
    create: XOR<OKRKeyResultCreateWithoutCheckinsInput, OKRKeyResultUncheckedCreateWithoutCheckinsInput>
    where?: OKRKeyResultWhereInput
  }

  export type OKRKeyResultUpdateToOneWithWhereWithoutCheckinsInput = {
    where?: OKRKeyResultWhereInput
    data: XOR<OKRKeyResultUpdateWithoutCheckinsInput, OKRKeyResultUncheckedUpdateWithoutCheckinsInput>
  }

  export type OKRKeyResultUpdateWithoutCheckinsInput = {
    descripcion?: StringFieldUpdateOperationsInput | string
    valor_base?: FloatFieldUpdateOperationsInput | number
    valor_target?: FloatFieldUpdateOperationsInput | number
    valor_actual?: FloatFieldUpdateOperationsInput | number
    tipo?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    objetivo?: OKRObjetivoUpdateOneRequiredWithoutKeyresultsNestedInput
  }

  export type OKRKeyResultUncheckedUpdateWithoutCheckinsInput = {
    id?: IntFieldUpdateOperationsInput | number
    objetivo_id?: IntFieldUpdateOperationsInput | number
    descripcion?: StringFieldUpdateOperationsInput | string
    valor_base?: FloatFieldUpdateOperationsInput | number
    valor_target?: FloatFieldUpdateOperationsInput | number
    valor_actual?: FloatFieldUpdateOperationsInput | number
    tipo?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FlujoPasoCreateWithoutFlujoInput = {
    orden: number
    nombre: string
    descripcion?: string | null
    responsable_rol?: string
  }

  export type FlujoPasoUncheckedCreateWithoutFlujoInput = {
    id?: number
    orden: number
    nombre: string
    descripcion?: string | null
    responsable_rol?: string
  }

  export type FlujoPasoCreateOrConnectWithoutFlujoInput = {
    where: FlujoPasoWhereUniqueInput
    create: XOR<FlujoPasoCreateWithoutFlujoInput, FlujoPasoUncheckedCreateWithoutFlujoInput>
  }

  export type FlujoPasoCreateManyFlujoInputEnvelope = {
    data: FlujoPasoCreateManyFlujoInput | FlujoPasoCreateManyFlujoInput[]
  }

  export type FlujoInstanciaCreateWithoutFlujoInput = {
    nombre: string
    empleado_id?: number | null
    estado?: string
    creado_por: number
    created_at?: Date | string
    updated_at?: Date | string
    pasos?: FlujoInstanciaPasoCreateNestedManyWithoutInstanciaInput
  }

  export type FlujoInstanciaUncheckedCreateWithoutFlujoInput = {
    id?: number
    nombre: string
    empleado_id?: number | null
    estado?: string
    creado_por: number
    created_at?: Date | string
    updated_at?: Date | string
    pasos?: FlujoInstanciaPasoUncheckedCreateNestedManyWithoutInstanciaInput
  }

  export type FlujoInstanciaCreateOrConnectWithoutFlujoInput = {
    where: FlujoInstanciaWhereUniqueInput
    create: XOR<FlujoInstanciaCreateWithoutFlujoInput, FlujoInstanciaUncheckedCreateWithoutFlujoInput>
  }

  export type FlujoInstanciaCreateManyFlujoInputEnvelope = {
    data: FlujoInstanciaCreateManyFlujoInput | FlujoInstanciaCreateManyFlujoInput[]
  }

  export type FlujoPasoUpsertWithWhereUniqueWithoutFlujoInput = {
    where: FlujoPasoWhereUniqueInput
    update: XOR<FlujoPasoUpdateWithoutFlujoInput, FlujoPasoUncheckedUpdateWithoutFlujoInput>
    create: XOR<FlujoPasoCreateWithoutFlujoInput, FlujoPasoUncheckedCreateWithoutFlujoInput>
  }

  export type FlujoPasoUpdateWithWhereUniqueWithoutFlujoInput = {
    where: FlujoPasoWhereUniqueInput
    data: XOR<FlujoPasoUpdateWithoutFlujoInput, FlujoPasoUncheckedUpdateWithoutFlujoInput>
  }

  export type FlujoPasoUpdateManyWithWhereWithoutFlujoInput = {
    where: FlujoPasoScalarWhereInput
    data: XOR<FlujoPasoUpdateManyMutationInput, FlujoPasoUncheckedUpdateManyWithoutFlujoInput>
  }

  export type FlujoPasoScalarWhereInput = {
    AND?: FlujoPasoScalarWhereInput | FlujoPasoScalarWhereInput[]
    OR?: FlujoPasoScalarWhereInput[]
    NOT?: FlujoPasoScalarWhereInput | FlujoPasoScalarWhereInput[]
    id?: IntFilter<"FlujoPaso"> | number
    flujo_id?: IntFilter<"FlujoPaso"> | number
    orden?: IntFilter<"FlujoPaso"> | number
    nombre?: StringFilter<"FlujoPaso"> | string
    descripcion?: StringNullableFilter<"FlujoPaso"> | string | null
    responsable_rol?: StringFilter<"FlujoPaso"> | string
  }

  export type FlujoInstanciaUpsertWithWhereUniqueWithoutFlujoInput = {
    where: FlujoInstanciaWhereUniqueInput
    update: XOR<FlujoInstanciaUpdateWithoutFlujoInput, FlujoInstanciaUncheckedUpdateWithoutFlujoInput>
    create: XOR<FlujoInstanciaCreateWithoutFlujoInput, FlujoInstanciaUncheckedCreateWithoutFlujoInput>
  }

  export type FlujoInstanciaUpdateWithWhereUniqueWithoutFlujoInput = {
    where: FlujoInstanciaWhereUniqueInput
    data: XOR<FlujoInstanciaUpdateWithoutFlujoInput, FlujoInstanciaUncheckedUpdateWithoutFlujoInput>
  }

  export type FlujoInstanciaUpdateManyWithWhereWithoutFlujoInput = {
    where: FlujoInstanciaScalarWhereInput
    data: XOR<FlujoInstanciaUpdateManyMutationInput, FlujoInstanciaUncheckedUpdateManyWithoutFlujoInput>
  }

  export type FlujoInstanciaScalarWhereInput = {
    AND?: FlujoInstanciaScalarWhereInput | FlujoInstanciaScalarWhereInput[]
    OR?: FlujoInstanciaScalarWhereInput[]
    NOT?: FlujoInstanciaScalarWhereInput | FlujoInstanciaScalarWhereInput[]
    id?: IntFilter<"FlujoInstancia"> | number
    flujo_id?: IntFilter<"FlujoInstancia"> | number
    nombre?: StringFilter<"FlujoInstancia"> | string
    empleado_id?: IntNullableFilter<"FlujoInstancia"> | number | null
    estado?: StringFilter<"FlujoInstancia"> | string
    creado_por?: IntFilter<"FlujoInstancia"> | number
    created_at?: DateTimeFilter<"FlujoInstancia"> | Date | string
    updated_at?: DateTimeFilter<"FlujoInstancia"> | Date | string
  }

  export type FlujoCreateWithoutPasosInput = {
    nombre: string
    descripcion?: string | null
    tipo?: string
    activo?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    instancias?: FlujoInstanciaCreateNestedManyWithoutFlujoInput
  }

  export type FlujoUncheckedCreateWithoutPasosInput = {
    id?: number
    nombre: string
    descripcion?: string | null
    tipo?: string
    activo?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    instancias?: FlujoInstanciaUncheckedCreateNestedManyWithoutFlujoInput
  }

  export type FlujoCreateOrConnectWithoutPasosInput = {
    where: FlujoWhereUniqueInput
    create: XOR<FlujoCreateWithoutPasosInput, FlujoUncheckedCreateWithoutPasosInput>
  }

  export type FlujoUpsertWithoutPasosInput = {
    update: XOR<FlujoUpdateWithoutPasosInput, FlujoUncheckedUpdateWithoutPasosInput>
    create: XOR<FlujoCreateWithoutPasosInput, FlujoUncheckedCreateWithoutPasosInput>
    where?: FlujoWhereInput
  }

  export type FlujoUpdateToOneWithWhereWithoutPasosInput = {
    where?: FlujoWhereInput
    data: XOR<FlujoUpdateWithoutPasosInput, FlujoUncheckedUpdateWithoutPasosInput>
  }

  export type FlujoUpdateWithoutPasosInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    tipo?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    instancias?: FlujoInstanciaUpdateManyWithoutFlujoNestedInput
  }

  export type FlujoUncheckedUpdateWithoutPasosInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    tipo?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    instancias?: FlujoInstanciaUncheckedUpdateManyWithoutFlujoNestedInput
  }

  export type FlujoCreateWithoutInstanciasInput = {
    nombre: string
    descripcion?: string | null
    tipo?: string
    activo?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    pasos?: FlujoPasoCreateNestedManyWithoutFlujoInput
  }

  export type FlujoUncheckedCreateWithoutInstanciasInput = {
    id?: number
    nombre: string
    descripcion?: string | null
    tipo?: string
    activo?: boolean
    created_at?: Date | string
    updated_at?: Date | string
    pasos?: FlujoPasoUncheckedCreateNestedManyWithoutFlujoInput
  }

  export type FlujoCreateOrConnectWithoutInstanciasInput = {
    where: FlujoWhereUniqueInput
    create: XOR<FlujoCreateWithoutInstanciasInput, FlujoUncheckedCreateWithoutInstanciasInput>
  }

  export type FlujoInstanciaPasoCreateWithoutInstanciaInput = {
    orden: number
    nombre: string
    descripcion?: string | null
    estado?: string
    completado_por?: number | null
    completado_at?: Date | string | null
    notas?: string | null
  }

  export type FlujoInstanciaPasoUncheckedCreateWithoutInstanciaInput = {
    id?: number
    orden: number
    nombre: string
    descripcion?: string | null
    estado?: string
    completado_por?: number | null
    completado_at?: Date | string | null
    notas?: string | null
  }

  export type FlujoInstanciaPasoCreateOrConnectWithoutInstanciaInput = {
    where: FlujoInstanciaPasoWhereUniqueInput
    create: XOR<FlujoInstanciaPasoCreateWithoutInstanciaInput, FlujoInstanciaPasoUncheckedCreateWithoutInstanciaInput>
  }

  export type FlujoInstanciaPasoCreateManyInstanciaInputEnvelope = {
    data: FlujoInstanciaPasoCreateManyInstanciaInput | FlujoInstanciaPasoCreateManyInstanciaInput[]
  }

  export type FlujoUpsertWithoutInstanciasInput = {
    update: XOR<FlujoUpdateWithoutInstanciasInput, FlujoUncheckedUpdateWithoutInstanciasInput>
    create: XOR<FlujoCreateWithoutInstanciasInput, FlujoUncheckedCreateWithoutInstanciasInput>
    where?: FlujoWhereInput
  }

  export type FlujoUpdateToOneWithWhereWithoutInstanciasInput = {
    where?: FlujoWhereInput
    data: XOR<FlujoUpdateWithoutInstanciasInput, FlujoUncheckedUpdateWithoutInstanciasInput>
  }

  export type FlujoUpdateWithoutInstanciasInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    tipo?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pasos?: FlujoPasoUpdateManyWithoutFlujoNestedInput
  }

  export type FlujoUncheckedUpdateWithoutInstanciasInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    tipo?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pasos?: FlujoPasoUncheckedUpdateManyWithoutFlujoNestedInput
  }

  export type FlujoInstanciaPasoUpsertWithWhereUniqueWithoutInstanciaInput = {
    where: FlujoInstanciaPasoWhereUniqueInput
    update: XOR<FlujoInstanciaPasoUpdateWithoutInstanciaInput, FlujoInstanciaPasoUncheckedUpdateWithoutInstanciaInput>
    create: XOR<FlujoInstanciaPasoCreateWithoutInstanciaInput, FlujoInstanciaPasoUncheckedCreateWithoutInstanciaInput>
  }

  export type FlujoInstanciaPasoUpdateWithWhereUniqueWithoutInstanciaInput = {
    where: FlujoInstanciaPasoWhereUniqueInput
    data: XOR<FlujoInstanciaPasoUpdateWithoutInstanciaInput, FlujoInstanciaPasoUncheckedUpdateWithoutInstanciaInput>
  }

  export type FlujoInstanciaPasoUpdateManyWithWhereWithoutInstanciaInput = {
    where: FlujoInstanciaPasoScalarWhereInput
    data: XOR<FlujoInstanciaPasoUpdateManyMutationInput, FlujoInstanciaPasoUncheckedUpdateManyWithoutInstanciaInput>
  }

  export type FlujoInstanciaPasoScalarWhereInput = {
    AND?: FlujoInstanciaPasoScalarWhereInput | FlujoInstanciaPasoScalarWhereInput[]
    OR?: FlujoInstanciaPasoScalarWhereInput[]
    NOT?: FlujoInstanciaPasoScalarWhereInput | FlujoInstanciaPasoScalarWhereInput[]
    id?: IntFilter<"FlujoInstanciaPaso"> | number
    instancia_id?: IntFilter<"FlujoInstanciaPaso"> | number
    orden?: IntFilter<"FlujoInstanciaPaso"> | number
    nombre?: StringFilter<"FlujoInstanciaPaso"> | string
    descripcion?: StringNullableFilter<"FlujoInstanciaPaso"> | string | null
    estado?: StringFilter<"FlujoInstanciaPaso"> | string
    completado_por?: IntNullableFilter<"FlujoInstanciaPaso"> | number | null
    completado_at?: DateTimeNullableFilter<"FlujoInstanciaPaso"> | Date | string | null
    notas?: StringNullableFilter<"FlujoInstanciaPaso"> | string | null
  }

  export type FlujoInstanciaCreateWithoutPasosInput = {
    nombre: string
    empleado_id?: number | null
    estado?: string
    creado_por: number
    created_at?: Date | string
    updated_at?: Date | string
    flujo: FlujoCreateNestedOneWithoutInstanciasInput
  }

  export type FlujoInstanciaUncheckedCreateWithoutPasosInput = {
    id?: number
    flujo_id: number
    nombre: string
    empleado_id?: number | null
    estado?: string
    creado_por: number
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type FlujoInstanciaCreateOrConnectWithoutPasosInput = {
    where: FlujoInstanciaWhereUniqueInput
    create: XOR<FlujoInstanciaCreateWithoutPasosInput, FlujoInstanciaUncheckedCreateWithoutPasosInput>
  }

  export type FlujoInstanciaUpsertWithoutPasosInput = {
    update: XOR<FlujoInstanciaUpdateWithoutPasosInput, FlujoInstanciaUncheckedUpdateWithoutPasosInput>
    create: XOR<FlujoInstanciaCreateWithoutPasosInput, FlujoInstanciaUncheckedCreateWithoutPasosInput>
    where?: FlujoInstanciaWhereInput
  }

  export type FlujoInstanciaUpdateToOneWithWhereWithoutPasosInput = {
    where?: FlujoInstanciaWhereInput
    data: XOR<FlujoInstanciaUpdateWithoutPasosInput, FlujoInstanciaUncheckedUpdateWithoutPasosInput>
  }

  export type FlujoInstanciaUpdateWithoutPasosInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    empleado_id?: NullableIntFieldUpdateOperationsInput | number | null
    estado?: StringFieldUpdateOperationsInput | string
    creado_por?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    flujo?: FlujoUpdateOneRequiredWithoutInstanciasNestedInput
  }

  export type FlujoInstanciaUncheckedUpdateWithoutPasosInput = {
    id?: IntFieldUpdateOperationsInput | number
    flujo_id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    empleado_id?: NullableIntFieldUpdateOperationsInput | number | null
    estado?: StringFieldUpdateOperationsInput | string
    creado_por?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OKRKeyResultCreateManyObjetivoInput = {
    id?: number
    descripcion: string
    valor_base?: number
    valor_target: number
    valor_actual?: number
    tipo?: string
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type OKRKeyResultUpdateWithoutObjetivoInput = {
    descripcion?: StringFieldUpdateOperationsInput | string
    valor_base?: FloatFieldUpdateOperationsInput | number
    valor_target?: FloatFieldUpdateOperationsInput | number
    valor_actual?: FloatFieldUpdateOperationsInput | number
    tipo?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    checkins?: OKRCheckinUpdateManyWithoutKeyresultNestedInput
  }

  export type OKRKeyResultUncheckedUpdateWithoutObjetivoInput = {
    id?: IntFieldUpdateOperationsInput | number
    descripcion?: StringFieldUpdateOperationsInput | string
    valor_base?: FloatFieldUpdateOperationsInput | number
    valor_target?: FloatFieldUpdateOperationsInput | number
    valor_actual?: FloatFieldUpdateOperationsInput | number
    tipo?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    checkins?: OKRCheckinUncheckedUpdateManyWithoutKeyresultNestedInput
  }

  export type OKRKeyResultUncheckedUpdateManyWithoutObjetivoInput = {
    id?: IntFieldUpdateOperationsInput | number
    descripcion?: StringFieldUpdateOperationsInput | string
    valor_base?: FloatFieldUpdateOperationsInput | number
    valor_target?: FloatFieldUpdateOperationsInput | number
    valor_actual?: FloatFieldUpdateOperationsInput | number
    tipo?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OKRCheckinCreateManyKeyresultInput = {
    id?: number
    valor: number
    comentario?: string | null
    usuario_id: number
    created_at?: Date | string
  }

  export type OKRCheckinUpdateWithoutKeyresultInput = {
    valor?: FloatFieldUpdateOperationsInput | number
    comentario?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_id?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OKRCheckinUncheckedUpdateWithoutKeyresultInput = {
    id?: IntFieldUpdateOperationsInput | number
    valor?: FloatFieldUpdateOperationsInput | number
    comentario?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_id?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OKRCheckinUncheckedUpdateManyWithoutKeyresultInput = {
    id?: IntFieldUpdateOperationsInput | number
    valor?: FloatFieldUpdateOperationsInput | number
    comentario?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_id?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FlujoPasoCreateManyFlujoInput = {
    id?: number
    orden: number
    nombre: string
    descripcion?: string | null
    responsable_rol?: string
  }

  export type FlujoInstanciaCreateManyFlujoInput = {
    id?: number
    nombre: string
    empleado_id?: number | null
    estado?: string
    creado_por: number
    created_at?: Date | string
    updated_at?: Date | string
  }

  export type FlujoPasoUpdateWithoutFlujoInput = {
    orden?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    responsable_rol?: StringFieldUpdateOperationsInput | string
  }

  export type FlujoPasoUncheckedUpdateWithoutFlujoInput = {
    id?: IntFieldUpdateOperationsInput | number
    orden?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    responsable_rol?: StringFieldUpdateOperationsInput | string
  }

  export type FlujoPasoUncheckedUpdateManyWithoutFlujoInput = {
    id?: IntFieldUpdateOperationsInput | number
    orden?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    responsable_rol?: StringFieldUpdateOperationsInput | string
  }

  export type FlujoInstanciaUpdateWithoutFlujoInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    empleado_id?: NullableIntFieldUpdateOperationsInput | number | null
    estado?: StringFieldUpdateOperationsInput | string
    creado_por?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pasos?: FlujoInstanciaPasoUpdateManyWithoutInstanciaNestedInput
  }

  export type FlujoInstanciaUncheckedUpdateWithoutFlujoInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    empleado_id?: NullableIntFieldUpdateOperationsInput | number | null
    estado?: StringFieldUpdateOperationsInput | string
    creado_por?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
    pasos?: FlujoInstanciaPasoUncheckedUpdateManyWithoutInstanciaNestedInput
  }

  export type FlujoInstanciaUncheckedUpdateManyWithoutFlujoInput = {
    id?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    empleado_id?: NullableIntFieldUpdateOperationsInput | number | null
    estado?: StringFieldUpdateOperationsInput | string
    creado_por?: IntFieldUpdateOperationsInput | number
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FlujoInstanciaPasoCreateManyInstanciaInput = {
    id?: number
    orden: number
    nombre: string
    descripcion?: string | null
    estado?: string
    completado_por?: number | null
    completado_at?: Date | string | null
    notas?: string | null
  }

  export type FlujoInstanciaPasoUpdateWithoutInstanciaInput = {
    orden?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: StringFieldUpdateOperationsInput | string
    completado_por?: NullableIntFieldUpdateOperationsInput | number | null
    completado_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notas?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FlujoInstanciaPasoUncheckedUpdateWithoutInstanciaInput = {
    id?: IntFieldUpdateOperationsInput | number
    orden?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: StringFieldUpdateOperationsInput | string
    completado_por?: NullableIntFieldUpdateOperationsInput | number | null
    completado_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notas?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FlujoInstanciaPasoUncheckedUpdateManyWithoutInstanciaInput = {
    id?: IntFieldUpdateOperationsInput | number
    orden?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: StringFieldUpdateOperationsInput | string
    completado_por?: NullableIntFieldUpdateOperationsInput | number | null
    completado_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notas?: NullableStringFieldUpdateOperationsInput | string | null
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use OKRObjetivoCountOutputTypeDefaultArgs instead
     */
    export type OKRObjetivoCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = OKRObjetivoCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use OKRKeyResultCountOutputTypeDefaultArgs instead
     */
    export type OKRKeyResultCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = OKRKeyResultCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use FlujoCountOutputTypeDefaultArgs instead
     */
    export type FlujoCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = FlujoCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use FlujoInstanciaCountOutputTypeDefaultArgs instead
     */
    export type FlujoInstanciaCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = FlujoInstanciaCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use OKRObjetivoDefaultArgs instead
     */
    export type OKRObjetivoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = OKRObjetivoDefaultArgs<ExtArgs>
    /**
     * @deprecated Use OKRKeyResultDefaultArgs instead
     */
    export type OKRKeyResultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = OKRKeyResultDefaultArgs<ExtArgs>
    /**
     * @deprecated Use OKRCheckinDefaultArgs instead
     */
    export type OKRCheckinArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = OKRCheckinDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CursoDefaultArgs instead
     */
    export type CursoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CursoDefaultArgs<ExtArgs>
    /**
     * @deprecated Use FlujoDefaultArgs instead
     */
    export type FlujoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = FlujoDefaultArgs<ExtArgs>
    /**
     * @deprecated Use FlujoPasoDefaultArgs instead
     */
    export type FlujoPasoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = FlujoPasoDefaultArgs<ExtArgs>
    /**
     * @deprecated Use FlujoInstanciaDefaultArgs instead
     */
    export type FlujoInstanciaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = FlujoInstanciaDefaultArgs<ExtArgs>
    /**
     * @deprecated Use FlujoInstanciaPasoDefaultArgs instead
     */
    export type FlujoInstanciaPasoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = FlujoInstanciaPasoDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}