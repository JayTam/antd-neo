import Page from './Page';
import SubPage from './SubPage';
import type { NeoPageActionType, NeoPageProps } from './types';

type CompoundedComponent = typeof Page & { SubPage: typeof SubPage };

const NeoPage = Page as CompoundedComponent;

NeoPage.SubPage = SubPage;

export default NeoPage;

export type { NeoPageActionType, NeoPageProps };
