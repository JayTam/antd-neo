import { isValueEmpty } from 'antd-neo/utils';
import { Button, Empty } from 'antd';
import { IMAGE_LIST } from './constants';
import './index.less';
import type { ImageInfo, ImageKey, NeoEmptyProps } from './types';
import { useLocale } from 'antd-neo/locale';
const NeoEmpty = (props: NeoEmptyProps) => {
  const { currentLocale } = useLocale('NeoEmpty');
  const {
    size = 'middle',
    image = 'default',
    title = '',
    description = currentLocale.empty,
    imageStyle = {},
    linkButtonProps,
    cancelButtonProps,
    okButtonProps,
    linkText,
    cancelText,
    okText,
    onLink,
    onCancel,
    onOk,
    className,
    ...resetProps
  } = props;

  let imgInfo: ImageInfo | undefined;

  if (typeof image === 'string' && Object.keys(IMAGE_LIST).includes(image)) {
    imgInfo = IMAGE_LIST[image as ImageKey];
  }

  return (
    <Empty
      {...resetProps}
      className={['neo-empty', className].join(' ')}
      image={imgInfo?.src || image}
      imageStyle={isValueEmpty(imageStyle) ? imgInfo?.imgSize[size] : imageStyle}
      description=""
    >
      {title && <div className="neo-empty-title">{title}</div>}
      {description && <div className="neo-empty-desc">{description}</div>}
      {linkText?.trim() && (
        <Button onClick={onLink} type="link" size="small" {...linkButtonProps}>
          {linkText}
        </Button>
      )}
      {(cancelText?.trim() || okText?.trim()) && (
        <div className="neo-empty-btn">
          {cancelText && (
            <Button onClick={onCancel} size="small" {...cancelButtonProps}>
              {cancelText}
            </Button>
          )}
          {okText && (
            <Button onClick={onOk} type="primary" size="small" {...okButtonProps}>
              {okText}
            </Button>
          )}
        </div>
      )}
    </Empty>
  );
};

export default NeoEmpty;
