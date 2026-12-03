import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  BaseRouteReuseStrategy,
} from '@angular/router';
import isEqual from 'lodash/isEqual';

/**
 * This is a route data flag: when true, the route (and its children) is re-created instead of reused
 * when its params change.
 * This is needed for exemple when going from one collection page to another.
 */
export const RELOAD_ON_PARAM_CHANGE = 'reloadOnParamChange';

/**
 * Same as Angular's default route reuse strategy, except for the routes flagged with
 * {@link RELOAD_ON_PARAM_CHANGE}: those are only reused if their params didn't change.
 * Needed for pages whose components read the resolved data only once (e.g. the collection page).
 */
@Injectable()
export class ReloadOnParamChangeRouteReuseStrategy extends BaseRouteReuseStrategy {

  shouldReuseRoute(future: ActivatedRouteSnapshot, curr: ActivatedRouteSnapshot): boolean {
    if (future.routeConfig !== curr.routeConfig) {
      return false;
    }
    if (future.routeConfig?.data?.[RELOAD_ON_PARAM_CHANGE] === true) {
      return isEqual(future.params, curr.params);
    }
    return true;
  }
}
