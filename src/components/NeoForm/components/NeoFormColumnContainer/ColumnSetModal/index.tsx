import NeoModal from 'antd-neo/components/NeoModal';
import { CloseOutlined } from '@ant-design/icons';
import { Button, Col, Popconfirm, Row, Space } from 'antd';
import { isNil } from 'lodash-es';
import { useMemo, useState } from 'react';
import type {
  ColumnStateListType,
  NeoTableColumnsWithKey,
} from '../../../../NeoTable/components/NeoTableColumnContainer/types';
import { columnsToColumnState } from '../../../../NeoTable/components/NeoTableColumnContainer/utils/state';
import ColumnSelect from '../../../../NeoTable/components/NeoTableColumnContainer/components/ColumnSelect';
import ColumnSort from '../../../../NeoTable/components/NeoTableColumnContainer/components/ColumnSort';
import type { NeoTableColumns } from 'antd-neo/components/NeoTable';
import { useLocale } from 'antd-neo/locale';

type ColumnSetModalProps = {
  columns: NeoTableColumns;
  defaultState: ColumnStateListType;
  resetState: ColumnStateListType;
  onFinish: (state: ColumnStateListType) => Promise<void>;
};

const ColumnSetModal = NeoModal.create((props: ColumnSetModalProps) => {
  const { columns: formColumns, defaultState, resetState, onFinish } = props;

  const columns = useMemo(() => formColumns as NeoTableColumnsWithKey, [formColumns]);

  const { currentLocale, globalLocale } = useLocale('NeoForm');

  const modal = NeoModal.useModal();

  const [columnState, setColumnState] = useState(defaultState);
  const [loading, setLoading] = useState(false);

  return (
    <NeoModal
      {...modal.props}
      width="800px"
      footer={null}
      closable={false}
      centered
      keyboard={!loading}
    >
      {/* header */}
      <div className="column-set-modal-header">
        <div className="column-set-modal-title">{currentLocale.setShow}</div>
        {!loading && (
          <CloseOutlined className="column-set-modal-close-icon" onClick={() => modal.close()} />
        )}
      </div>
      {/* content */}
      <Row gutter={16} className="column-set-container">
        <Col span={16}>
          <ColumnSelect
            columns={columns}
            columnState={columnState}
            setColumnState={setColumnState}
          />
        </Col>
        <Col span={8}>
          <ColumnSort
            columns={columns}
            columnState={columnState}
            setColumnState={setColumnState}
            columnFixed={false}
          />
        </Col>
      </Row>
      {/* footer */}
      <div className="column-set-model-footer">
        <Popconfirm
          title={currentLocale.resetInitial}
          okText={globalLocale.ok}
          cancelText={globalLocale.cancel}
          onConfirm={() => {
            if (isNil(resetState)) {
              setColumnState(columnsToColumnState(columns));
            } else {
              setColumnState(resetState);
            }
          }}
        >
          <Button>{globalLocale.reset}</Button>
        </Popconfirm>

        <Space>
          <Button onClick={() => modal.close()}>{globalLocale.cancel}</Button>
          <Button
            type="primary"
            onClick={() => {
              setLoading(true);
              onFinish(columnState)
                .then(() => {
                  modal.close();
                })
                .finally(() => {
                  setLoading(false);
                });
            }}
          >
            {globalLocale.ok}
          </Button>
        </Space>
      </div>
    </NeoModal>
  );
});

export default ColumnSetModal;
