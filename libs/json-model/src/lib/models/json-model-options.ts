import { InjectionToken } from '@angular/core';

export interface JsonModelOptions {
  useDateMapper?: boolean;
  useDateTimeMapper?: boolean;
  keepUnknownAttributes?: boolean; // in case the resource has an attribute not present in the AP, we still use the value instead of throwing an error.
}

export const DEFAULT_JSON_MODEL_OPTIONS: Required<JsonModelOptions> = {
  useDateMapper: false,
  useDateTimeMapper: false,
  keepUnknownAttributes: false,
};

export const JSON_MODEL_OPTIONS = new InjectionToken<Required<JsonModelOptions>>('JsonModelOptions', {
  factory: () => DEFAULT_JSON_MODEL_OPTIONS,
});
