import * as AntdNeo from '../index';

describe('antd-neo public exports', () => {
  const neoKeys = [
    'NeoActionButton',
    'NeoActions',
    'NeoConfigProvider',
    'NeoConfirm',
    'NeoCopy',
    'NeoDescriptions',
    'NeoDrawer',
    'NeoEmpty',
    'NeoField',
    'NeoForm',
    'NeoIconFont',
    'NeoLayout',
    'NeoModal',
    'NeoPage',
    'NeoSearch',
    'NeoStatus',
    'NeoTable',
    'NeoTitle',
    'NeoCodeEditor',
    'NeoDiffEditor',
    'NeoRichText',
    'antdNeoTheme',
  ] as const;

  it.each(neoKeys)('exports %s', (key) => {
    expect(AntdNeo[key]).toBeDefined();
  });

  it('no longer exports legacy Ms* aliases', () => {
    const legacy = Object.keys(AntdNeo).filter((key) => /^(Ms[A-Z]|antdMsTheme$)/.test(key));
    expect(legacy).toEqual([]);
  });

  it('does not export usePageSession', () => {
    expect(AntdNeo).not.toHaveProperty('usePageSession');
  });
});
