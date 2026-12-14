import { NeoConfigProvider } from 'antd-neo';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useNavigate } from 'react-router-dom';
import NeoLayout from '../layout';

function Boom({ fail }: { fail: boolean }) {
  if (fail) {
    throw new Error('boom');
  }
  return <div>page-ok</div>;
}

function Nav() {
  const navigate = useNavigate();
  return (
    <button type="button" onClick={() => navigate('/ok')}>
      go-ok
    </button>
  );
}

describe('NeoLayout error boundary', () => {
  test('pathname change clears the fallback', () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <NeoConfigProvider>
        <MemoryRouter initialEntries={['/bad']}>
          <Nav />
          <NeoLayout routes={[]}>
            <Routes>
              <Route path="/bad" element={<Boom fail />} />
              <Route path="/ok" element={<Boom fail={false} />} />
            </Routes>
          </NeoLayout>
        </MemoryRouter>
      </NeoConfigProvider>,
    );

    expect(screen.getByText('回到首页')).toBeInTheDocument();

    fireEvent.click(screen.getByText('go-ok'));

    expect(screen.getByText('page-ok')).toBeInTheDocument();
    expect(screen.queryByText('回到首页')).not.toBeInTheDocument();

    errorSpy.mockRestore();
  });
});
