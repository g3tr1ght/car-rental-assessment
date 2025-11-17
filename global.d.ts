// import { ValueOf } from 'type-fest';

type ArrayEntry<BaseType extends unknown[]> = [number, BaseType[number]];
type MapKey<BaseType> = BaseType extends Map<infer KeyType, unknown> ? KeyType : never;
type MapValue<BaseType> = BaseType extends Map<unknown, infer ValueType> ? ValueType : never;

type MapEntry<BaseType> = [MapKey<BaseType>, MapValue<BaseType>];
type ObjectEntry<BaseType> = [keyof BaseType & string, BaseType[keyof BaseType & string]];
type SetEntry<BaseType> = BaseType extends Set<infer ItemType> ? [ItemType, ItemType] : never;

type ArrayEntries<BaseType extends unknown[]> = Array<ArrayEntry<BaseType>>;
type MapEntries<BaseType> = Array<MapEntry<BaseType>>;
type ObjectEntries<BaseType> = Array<ObjectEntry<BaseType>>;
type SetEntries<BaseType extends Set<unknown>> = Array<SetEntry<BaseType>>;

/**
 * Replacement for `type-fest` `Entries` type patching inferred object key type by intersecting with `string`,
 * so it doesn't come as `string | number`.
 */
type Entries<BaseType> =
  BaseType extends Map<unknown, unknown>
    ? MapEntries<BaseType>
    : BaseType extends Set<unknown>
      ? SetEntries<BaseType>
      : BaseType extends unknown[]
        ? ArrayEntries<BaseType>
        : BaseType extends object
          ? ObjectEntries<BaseType>
          : never;

declare global {
  interface Array<T> {
    /**
     * Determines whether an array includes a certain element, returning true or false as appropriate.
     * @param searchElement The element to search for.
     * @param fromIndex The position in this array at which to begin searching for searchElement.
     *
     * NOTE: This is a custom monkey-patch of the original type from typescript/lib/lib.es2016.array.include.d.ts
     * @see https://github.com/microsoft/TypeScript/issues/26255
     */
    includes<U>(searchElement: U, fromIndex?: number): U extends T ? boolean : false;
  }
  interface ReadonlyArray<T> {
    /**
     * Determines whether an array includes a certain element, returning true or false as appropriate.
     * @param searchElement The element to search for.
     * @param fromIndex The position in this array at which to begin searching for searchElement.
     *
     * NOTE: This is a custom monkey-patch of the original type from typescript/lib/lib.es2016.array.include.d.ts
     * @see https://github.com/microsoft/TypeScript/issues/26255
     */
    includes<U>(searchElement: U, fromIndex?: number): U extends T ? boolean : false;
  }
  interface ObjectConstructor {
    /**
     * Returns an array of key/values of the enumerable properties of an object
     * @param obj Object that contains the properties and methods. This can be an object that you created or an existing Document Object Model (DOM) object.
     *
     * NOTE: This is a custom monkey-patch of the original type from typescript/lib/typescript/lib/lib.es2017.object.d.ts
     * @see https://github.com/microsoft/TypeScript/issues/26255
     */
    entries<T extends object>(obj: T): Entries<T>;
    /**
     * Returns the names of the enumerable string properties and methods of an object.
     * @param obj Object that contains the properties and methods. This can be an object that you created or an existing Document Object Model (DOM) object.
     *
     * NOTE: This is a custom monkey-patch of the original type from typescript/lib/typescript/lib/lib.es5.d.ts
     * @see https://github.com/microsoft/TypeScript/issues/26255
     */
    keys<T extends object>(obj: T): Array<keyof T & string>;
    // TODO Can't do this yet: https://stackoverflow.com/a/73710713
    // values<T extends object>(obj: T): Array<ValueOf<T>>;
  }
  interface Set<T> {
    /**
     * Determines whether a set has a certain element, returning true or false as appropriate.
     * @param value The element to search for.
     *
     * NOTE: This is a custom monkey-patch of the original type from typescript/lib/lib.es2016.array.include.d.ts
     * @see https://github.com/microsoft/TypeScript/issues/26255
     */
    has<U>(value: U): U extends T ? boolean : false;
  }
  interface WeakSet<T extends object> {
    /**
     * Determines whether a set has a certain element, returning true or false as appropriate.
     * @param value The element to search for.
     *
     * NOTE: This is a custom monkey-patch of the original type from typescript/lib/lib.es2016.array.include.d.ts
     * @see https://github.com/microsoft/TypeScript/issues/26255
     */
    has<U>(value: U): U extends T ? boolean : false;
  }
}

export {};
