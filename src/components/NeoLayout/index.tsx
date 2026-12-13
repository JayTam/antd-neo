import BreadCrumb from './components/Breadcrumb';
import Menu from './components/Menu';
import { useNeoLayout } from './context';
import NeoLayoutIndex from './layout';
import type {
  MenuItem,
  NeoLayoutRoutes,
  NeoLayoutRouteType,
  NeoMenuProps,
  RoutesItem,
} from './types';

type NeoLayoutType = typeof NeoLayoutIndex;

type CompoundedComponent = NeoLayoutType & {
  Menu: typeof Menu;
  BreadCrumb: typeof BreadCrumb;
  useNeoLayout: typeof useNeoLayout;
};

const NeoLayout = NeoLayoutIndex as CompoundedComponent;
NeoLayout.Menu = Menu;
NeoLayout.BreadCrumb = BreadCrumb;
NeoLayout.useNeoLayout = useNeoLayout;

export default NeoLayout;
export type { NeoLayoutRoutes, NeoMenuProps, NeoLayoutRouteType, MenuItem, RoutesItem };
