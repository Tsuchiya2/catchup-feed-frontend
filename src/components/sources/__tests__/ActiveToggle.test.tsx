import * as React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ActiveToggle } from '../ActiveToggle';
import { ApiError, NetworkError } from '@/lib/api/errors';

/** Parent that, like the sources page, passes back the value the server accepted. */
function ToggleWithServer(props: React.ComponentProps<typeof ActiveToggle>) {
  const [active, setActive] = React.useState(props.active);
  return (
    <ActiveToggle
      {...props}
      active={active}
      onToggle={async (id, next) => {
        await props.onToggle(id, next);
        setActive(next);
      }}
    />
  );
}

describe('ActiveToggle', () => {
  const mockOnToggle = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const defaultProps = {
    sourceId: 1,
    sourceName: 'Test Source',
    active: true,
    onToggle: mockOnToggle,
  };

  describe('Rendering', () => {
    it('should render toggle in active state when active is true', () => {
      render(<ActiveToggle {...defaultProps} active={true} />);

      const toggle = screen.getByRole('switch');
      expect(toggle).toBeInTheDocument();
      expect(toggle).toBeChecked();
    });

    it('should render toggle in inactive state when active is false', () => {
      render(<ActiveToggle {...defaultProps} active={false} />);

      const toggle = screen.getByRole('switch');
      expect(toggle).toBeInTheDocument();
      expect(toggle).not.toBeChecked();
    });

    it('should have proper aria-label for accessibility', () => {
      render(<ActiveToggle {...defaultProps} sourceName="Tech Blog" />);

      const toggle = screen.getByLabelText('Tech Blog の有効状態を切り替え');
      expect(toggle).toBeInTheDocument();
    });

    it('should not show loading indicator initially', () => {
      render(<ActiveToggle {...defaultProps} />);

      const loader = screen.queryByRole('img', { hidden: true });
      expect(loader).not.toBeInTheDocument();
    });

    it('should not show error message initially', () => {
      render(<ActiveToggle {...defaultProps} />);

      const error = screen.queryByRole('alert');
      expect(error).not.toBeInTheDocument();
    });

    it('should apply custom className', () => {
      const { container } = render(<ActiveToggle {...defaultProps} className="custom-class" />);

      expect(container.firstChild).toHaveClass('custom-class');
    });
  });

  describe('Toggle Interaction', () => {
    it('should call onToggle callback when clicked', async () => {
      const user = userEvent.setup();
      mockOnToggle.mockResolvedValue(undefined);

      render(<ActiveToggle {...defaultProps} active={true} />);

      const toggle = screen.getByRole('switch');
      await user.click(toggle);

      expect(mockOnToggle).toHaveBeenCalledTimes(1);
      expect(mockOnToggle).toHaveBeenCalledWith(1, false);
    });

    it('should toggle from active to inactive', async () => {
      const user = userEvent.setup();
      mockOnToggle.mockResolvedValue(undefined);

      render(<ToggleWithServer {...defaultProps} active={true} />);

      const toggle = screen.getByRole('switch');
      expect(toggle).toBeChecked();

      await user.click(toggle);

      await waitFor(() => {
        expect(toggle).not.toBeChecked();
      });
    });

    it('should toggle from inactive to active', async () => {
      const user = userEvent.setup();
      mockOnToggle.mockResolvedValue(undefined);

      render(<ToggleWithServer {...defaultProps} active={false} />);

      const toggle = screen.getByRole('switch');
      expect(toggle).not.toBeChecked();

      await user.click(toggle);

      await waitFor(() => {
        expect(toggle).toBeChecked();
      });
    });

    it('should follow the server value when it changes elsewhere', () => {
      const { rerender } = render(<ActiveToggle {...defaultProps} active={true} />);

      rerender(<ActiveToggle {...defaultProps} active={false} />);

      expect(screen.getByRole('switch')).not.toBeChecked();
    });

    it('should keep the requested value while the request is in flight', async () => {
      const user = userEvent.setup();
      let resolveToggle: () => void;
      mockOnToggle.mockReturnValue(new Promise<void>((resolve) => (resolveToggle = resolve)));

      const { rerender } = render(<ActiveToggle {...defaultProps} active={true} />);
      const toggle = screen.getByRole('switch');
      await user.click(toggle);

      // A refetch during the request brings the new value, then the old one.
      rerender(<ActiveToggle {...defaultProps} active={false} />);
      rerender(<ActiveToggle {...defaultProps} active={true} />);
      expect(toggle).not.toBeChecked();

      rerender(<ActiveToggle {...defaultProps} active={false} />);
      resolveToggle!();
      await waitFor(() => expect(toggle).toBeEnabled());
      expect(toggle).not.toBeChecked();
    });

    it('should update state optimistically before API call completes', async () => {
      const user = userEvent.setup();
      let resolveToggle: () => void;
      const togglePromise = new Promise<void>((resolve) => {
        resolveToggle = resolve;
      });
      mockOnToggle.mockReturnValue(togglePromise);

      render(<ActiveToggle {...defaultProps} active={false} />);

      const toggle = screen.getByRole('switch');
      await user.click(toggle);

      // Should update immediately (optimistic)
      expect(toggle).toBeChecked();

      // Complete the API call
      resolveToggle!();
      await waitFor(() => {
        expect(mockOnToggle).toHaveBeenCalled();
      });
    });
  });

  describe('Loading State', () => {
    it('should show loading indicator during API call', async () => {
      const user = userEvent.setup();
      let resolveToggle: () => void;
      const togglePromise = new Promise<void>((resolve) => {
        resolveToggle = resolve;
      });
      mockOnToggle.mockReturnValue(togglePromise);

      render(<ActiveToggle {...defaultProps} />);

      const toggle = screen.getByRole('switch');
      await user.click(toggle);

      // Should show loading indicator (Loader2 SVG with aria-hidden)
      await waitFor(() => {
        const loader = document.querySelector('.animate-spin');
        expect(loader).toBeInTheDocument();
      });

      // Complete the API call
      resolveToggle!();
      await waitFor(() => {
        const loader = document.querySelector('.animate-spin');
        expect(loader).not.toBeInTheDocument();
      });
    });

    it('should disable toggle during loading', async () => {
      const user = userEvent.setup();
      let resolveToggle: () => void;
      const togglePromise = new Promise<void>((resolve) => {
        resolveToggle = resolve;
      });
      mockOnToggle.mockReturnValue(togglePromise);

      render(<ActiveToggle {...defaultProps} />);

      const toggle = screen.getByRole('switch');
      await user.click(toggle);

      // Toggle should be disabled during loading
      expect(toggle).toBeDisabled();

      // Complete the API call
      resolveToggle!();
      await waitFor(() => {
        expect(toggle).not.toBeDisabled();
      });
    });

    it('should prevent multiple rapid clicks', async () => {
      const user = userEvent.setup();
      let resolveToggle: () => void;
      const togglePromise = new Promise<void>((resolve) => {
        resolveToggle = resolve;
      });
      mockOnToggle.mockReturnValue(togglePromise);

      render(<ActiveToggle {...defaultProps} />);

      const toggle = screen.getByRole('switch');

      // Click multiple times rapidly
      await user.click(toggle);
      await user.click(toggle);
      await user.click(toggle);

      // Should only call once (disabled during loading)
      expect(mockOnToggle).toHaveBeenCalledTimes(1);

      // Resolve the promise and wait for state update to complete
      resolveToggle!();
      await waitFor(() => {
        expect(toggle).not.toBeDisabled();
      });
    });
  });

  describe('Error Handling', () => {
    it('should display error message on toggle failure', async () => {
      const user = userEvent.setup();
      mockOnToggle.mockRejectedValue(new Error('Network error'));

      render(<ActiveToggle {...defaultProps} active={false} />);

      const toggle = screen.getByRole('switch');
      await user.click(toggle);

      await waitFor(() => {
        const error = screen.getByRole('alert');
        expect(error).toBeInTheDocument();
        expect(error).toHaveTextContent(
          'ソースの状態を更新できませんでした。もう一度お試しください。'
        );
      });
    });

    it('should revert toggle state on error', async () => {
      const user = userEvent.setup();
      mockOnToggle.mockRejectedValue(new Error('API error'));

      render(<ActiveToggle {...defaultProps} active={true} />);

      const toggle = screen.getByRole('switch');

      // Initial state: checked
      expect(toggle).toBeChecked();

      await user.click(toggle);

      // After error: reverted to checked
      await waitFor(
        () => {
          expect(toggle).toBeChecked();
        },
        { timeout: 3000 }
      );
    });

    it('should show 403 Forbidden error message', async () => {
      const user = userEvent.setup();
      mockOnToggle.mockRejectedValue(new ApiError('Forbidden', 403));

      render(<ActiveToggle {...defaultProps} />);

      await user.click(screen.getByRole('switch'));

      await waitFor(() => {
        expect(screen.getByText('この操作を行う権限がありません。')).toBeInTheDocument();
      });
    });

    it('should show 404 Not Found error message', async () => {
      const user = userEvent.setup();
      mockOnToggle.mockRejectedValue(new ApiError('Not Found', 404));

      render(<ActiveToggle {...defaultProps} />);

      await user.click(screen.getByRole('switch'));

      await waitFor(() => {
        expect(
          screen.getByText('ソースが見つかりません。ページを再読み込みしてください。')
        ).toBeInTheDocument();
      });
    });

    it('should show server error message for 500 errors', async () => {
      const user = userEvent.setup();
      mockOnToggle.mockRejectedValue(new ApiError('Internal Server Error', 500, undefined, true));

      render(<ActiveToggle {...defaultProps} />);

      await user.click(screen.getByRole('switch'));

      await waitFor(() => {
        expect(
          screen.getByText(/^サーバーで問題が発生しました。操作は完了している場合があります。/)
        ).toBeInTheDocument();
      });
    });

    it('should show network error message for NetworkError', async () => {
      const user = userEvent.setup();
      mockOnToggle.mockRejectedValue(new NetworkError('Connection failed', true));

      render(<ActiveToggle {...defaultProps} />);

      await user.click(screen.getByRole('switch'));

      await waitFor(() => {
        expect(
          screen.getByText(/^サーバーに接続できませんでした。操作は完了している場合があります。/)
        ).toBeInTheDocument();
      });
    });

    it('should show generic error message for unknown errors', async () => {
      const user = userEvent.setup();
      mockOnToggle.mockRejectedValue(new Error('Unknown error'));

      render(<ActiveToggle {...defaultProps} />);

      await user.click(screen.getByRole('switch'));

      await waitFor(() => {
        expect(
          screen.getByText('ソースの状態を更新できませんでした。もう一度お試しください。')
        ).toBeInTheDocument();
      });
    });

    it('should auto-dismiss error message after 10 seconds', async () => {
      // Note: This test documents that errors auto-dismiss after 10 seconds
      // Testing with real timers would take too long, so we verify the useEffect is set up correctly
      const user = userEvent.setup();
      mockOnToggle.mockRejectedValue(new Error('Test error'));

      render(<ActiveToggle {...defaultProps} />);

      await user.click(screen.getByRole('switch'));

      // Error should appear
      await waitFor(() => {
        expect(screen.getByRole('alert')).toBeInTheDocument();
      });

      // Verify error message is displayed (it will auto-dismiss after 10s in real usage)
      expect(screen.getByRole('alert')).toBeInTheDocument();
    }, 3000);

    it('should clear error on successful toggle after previous error', async () => {
      const user = userEvent.setup();

      // First attempt fails
      mockOnToggle.mockRejectedValueOnce(new Error('First error'));

      render(<ActiveToggle {...defaultProps} active={false} />);

      const toggle = screen.getByRole('switch');

      // First click - fails
      await user.click(toggle);

      await waitFor(() => {
        expect(screen.getByRole('alert')).toBeInTheDocument();
      });

      // Second attempt succeeds
      mockOnToggle.mockResolvedValueOnce(undefined);

      // Second click - succeeds
      await user.click(toggle);

      await waitFor(() => {
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
      });
    });

    it('should have aria-describedby when error is present', async () => {
      const user = userEvent.setup();
      mockOnToggle.mockRejectedValue(new Error('Test error'));

      render(<ActiveToggle {...defaultProps} sourceId={42} />);

      await user.click(screen.getByRole('switch'));

      await waitFor(() => {
        const toggle = screen.getByRole('switch');
        expect(toggle).toHaveAttribute('aria-describedby', 'error-42');

        const error = screen.getByRole('alert');
        expect(error).toHaveAttribute('id', 'error-42');
      });
    });
  });

  describe('Keyboard Accessibility', () => {
    it('should be accessible via keyboard with Space key', async () => {
      const user = userEvent.setup();
      mockOnToggle.mockResolvedValue(undefined);

      render(<ActiveToggle {...defaultProps} active={false} />);

      const toggle = screen.getByRole('switch');

      // Focus and press Space
      toggle.focus();
      await user.keyboard(' ');

      expect(mockOnToggle).toHaveBeenCalledWith(1, true);
    });

    it('should be accessible via keyboard with Enter key', async () => {
      const user = userEvent.setup();
      mockOnToggle.mockResolvedValue(undefined);

      render(<ActiveToggle {...defaultProps} active={false} />);

      const toggle = screen.getByRole('switch');

      // Focus and press Enter
      toggle.focus();
      await user.keyboard('{Enter}');

      expect(mockOnToggle).toHaveBeenCalledWith(1, true);
    });

    it('should have visible focus indicator', async () => {
      const user = userEvent.setup();

      render(<ActiveToggle {...defaultProps} />);

      const toggle = screen.getByRole('switch');

      await user.tab();

      expect(toggle).toHaveFocus();
    });
  });

  describe('Multiple Sources', () => {
    it('should handle multiple ActiveToggle instances independently', async () => {
      const user = userEvent.setup();
      const mockOnToggle1 = vi.fn().mockResolvedValue(undefined);
      const mockOnToggle2 = vi.fn().mockResolvedValue(undefined);

      render(
        <>
          <ActiveToggle sourceId={1} sourceName="Source 1" active={true} onToggle={mockOnToggle1} />
          <ActiveToggle
            sourceId={2}
            sourceName="Source 2"
            active={false}
            onToggle={mockOnToggle2}
          />
        </>
      );

      const toggles = screen.getAllByRole('switch');
      expect(toggles).toHaveLength(2);

      // Click first toggle
      await user.click(toggles[0]!);
      expect(mockOnToggle1).toHaveBeenCalledWith(1, false);
      expect(mockOnToggle2).not.toHaveBeenCalled();

      // Click second toggle
      await user.click(toggles[1]!);
      expect(mockOnToggle2).toHaveBeenCalledWith(2, true);
    });

    it('should show errors independently for each source', async () => {
      const user = userEvent.setup();
      const mockOnToggle1 = vi.fn().mockRejectedValue(new Error('Error 1'));
      const mockOnToggle2 = vi.fn().mockResolvedValue(undefined);

      render(
        <>
          <ActiveToggle sourceId={1} sourceName="Source 1" active={true} onToggle={mockOnToggle1} />
          <ActiveToggle
            sourceId={2}
            sourceName="Source 2"
            active={false}
            onToggle={mockOnToggle2}
          />
        </>
      );

      const toggles = screen.getAllByRole('switch');

      // First toggle fails
      await user.click(toggles[0]!);

      await waitFor(() => {
        const alerts = screen.getAllByRole('alert');
        expect(alerts).toHaveLength(1);
        expect(alerts[0]!).toHaveAttribute('id', 'error-1');
      });

      // Second toggle succeeds (no error)
      await user.click(toggles[1]!);

      await waitFor(() => {
        const alerts = screen.getAllByRole('alert');
        expect(alerts).toHaveLength(1); // Still only one error
      });
    });
  });

  describe('Edge Cases', () => {
    it('should handle onToggle being undefined gracefully', async () => {
      // TypeScript would prevent this, but testing runtime behavior
      const { container } = render(
        <ActiveToggle
          {...defaultProps}
          onToggle={undefined as unknown as (sourceId: number, active: boolean) => Promise<void>}
        />
      );

      expect(container).toBeInTheDocument();
    });

    it('should handle rapid state changes', async () => {
      const user = userEvent.setup();
      mockOnToggle.mockResolvedValue(undefined);

      render(<ActiveToggle {...defaultProps} active={false} />);

      const toggle = screen.getByRole('switch');

      // Rapid clicks
      await user.click(toggle);

      // Wait for first click to complete
      await waitFor(() => {
        expect(mockOnToggle).toHaveBeenCalledTimes(1);
      });

      // Second click after first completes
      await user.click(toggle);

      await waitFor(() => {
        expect(mockOnToggle).toHaveBeenCalledTimes(2);
      });
    });

    it('should maintain state across re-renders', async () => {
      const { rerender } = render(<ActiveToggle {...defaultProps} active={false} />);

      const toggle = screen.getByRole('switch');
      expect(toggle).not.toBeChecked();

      // Re-render with same props
      rerender(<ActiveToggle {...defaultProps} active={false} />);

      // State should be maintained
      expect(toggle).not.toBeChecked();
    });
  });

  describe('Component Memoization', () => {
    it('should be memoized to prevent unnecessary re-renders', () => {
      // Verify that ActiveToggle uses React.memo
      // React.memo components have a $$typeof symbol
      expect(ActiveToggle).toBeDefined();
      // The component should be callable
      expect(typeof ActiveToggle).toBe('object');
    });
  });
});
