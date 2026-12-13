import { NeoConfigProvider } from 'antd-neo';
import { act, fireEvent, render, screen } from '@testing-library/react';
import BasicDemo from '../__demo__/basic';
import LoadingDemo from '../__demo__/loading';

describe('NeoModal', () => {
  test('NeoModal.open 正常打开弹窗', async () => {
    await act(async () => {
      render(<BasicDemo />, { wrapper: NeoConfigProvider });
    });

    await act(async () => {
      fireEvent.click(screen.getByText('打 开'));
    });

    expect(screen.getByText('弹窗标题')).toBeInTheDocument();
  });

  test('确定按钮异步', async () => {
    jest.useFakeTimers();
    await act(async () => {
      render(<LoadingDemo />, { wrapper: NeoConfigProvider });
    });

    await act(async () => {
      fireEvent.click(screen.getByText('打 开'));
    });

    await act(async () => {
      fireEvent.click(screen.getByText('OK'));
    });

    expect(screen.getByRole('img', { name: 'loading' })).toBeInTheDocument();

    await act(async () => {
      jest.advanceTimersByTime(2000);
    });

    expect(screen.queryByRole('img', { name: 'loading' })).not.toBeInTheDocument();

    jest.useRealTimers();
  });

  test('取消按钮异步', async () => {
    jest.useFakeTimers();
    await act(async () => {
      render(<LoadingDemo />, { wrapper: NeoConfigProvider });
    });

    await act(async () => {
      fireEvent.click(screen.getByText('打 开'));
    });

    await act(async () => {
      fireEvent.click(screen.getByText('Cancel'));
    });

    expect(screen.getByRole('img', { name: 'loading' })).toBeInTheDocument();

    await act(async () => {
      jest.advanceTimersByTime(2000);
    });

    expect(screen.queryByRole('img', { name: 'loading' })).not.toBeInTheDocument();

    jest.useRealTimers();
  });
});
