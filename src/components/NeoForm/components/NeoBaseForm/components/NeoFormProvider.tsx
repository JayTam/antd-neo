import { useRef } from 'react';
import type { NeoFormProps } from '../../../types';
import { NeoFormContext } from '../../../contexts/form';
import { forOwn } from 'lodash-es';

type CollapseRegisterType = Record<
  string,
  { collapse: boolean; setCollapse: React.Dispatch<React.SetStateAction<boolean>> }
>;

function NeoFormProvider<D, P, R>(props: NeoFormProps<D, P, R>) {
  const { rowProps = { gutter: 32 }, valuesNormal, children, getPopupContainer } = props;

  const collapseRegisterRef = useRef<CollapseRegisterType>({});

  return (
    <NeoFormContext.Provider
      value={{
        openAllCollapse() {
          if (collapseRegisterRef.current) {
            forOwn(collapseRegisterRef.current, (item) => {
              item.setCollapse(false);
            });
          }
        },
        closeAllCollapse() {
          if (collapseRegisterRef.current) {
            forOwn(collapseRegisterRef.current, (item) => {
              item.setCollapse(true);
            });
          }
        },
        registCollapse: (key, collapse, setCollapse) => {
          if (collapseRegisterRef.current) {
            collapseRegisterRef.current[key] = { collapse, setCollapse };
          }
        },
        rowProps,
        valuesNormal,
        getPopupContainer,
      }}
    >
      {children}
    </NeoFormContext.Provider>
  );
}

export default NeoFormProvider;
