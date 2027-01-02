/**
 * EditSourceDialog Component Tests
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EditSourceDialog } from './EditSourceDialog';
import { ApiError } from '@/lib/api/errors';
import * as useUpdateSourceModule from '@/hooks/useUpdateSource';
import type { Source } from '@/types/api';

// Mock the useUpdateSource hook
vi.mock('@/hooks/useUpdateSource', () => ({
  useUpdateSource: vi.fn(),
}));

describe('EditSourceDialog', () => {
  const mockSource: Source = {
    id: 1,
    name: 'Tech Blog',
    feed_url: 'https://example.com/feed.xml',
    url: 'https://example.com/feed.xml',
    category: 'dev',
    lang: 'en',
    active: true,
    created_at: '2025-01-01T00:00:00Z',
  };

  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    source: mockSource,
    onSuccess: vi.fn(),
  };

  const mockMutateAsync = vi.fn();
  const mockReset = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    vi.mocked(useUpdateSourceModule.useUpdateSource).mockReturnValue({
      updateSource: vi.fn(),
      mutateAsync: mockMutateAsync,
      isPending: false,
      error: null,
      reset: mockReset,
      isSuccess: false,
    });
  });

  describe('Rendering', () => {
    it('renders dialog when isOpen is true', () => {
      render(<EditSourceDialog {...defaultProps} isOpen={true} />);

      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('does not render dialog when isOpen is false', () => {
      render(<EditSourceDialog {...defaultProps} isOpen={false} />);

      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('renders dialog title "Edit Source"', () => {
      render(<EditSourceDialog {...defaultProps} />);

      expect(screen.getByText('ソースを編集')).toBeInTheDocument();
    });

    it('renders dialog description', () => {
      render(<EditSourceDialog {...defaultProps} />);

      expect(screen.getByText('ソースの内容を編集します。')).toBeInTheDocument();
    });

    it('renders the SourceForm with pre-populated values', () => {
      render(<EditSourceDialog {...defaultProps} />);

      // Check that form fields exist
      const nameInput = screen.getByLabelText('ソース名') as HTMLInputElement;
      const urlInput = screen.getByLabelText('フィード URL') as HTMLInputElement;

      expect(nameInput).toBeInTheDocument();
      expect(urlInput).toBeInTheDocument();

      // Check that values are pre-populated from source prop
      expect(nameInput.value).toBe('Tech Blog');
      expect(urlInput.value).toBe('https://example.com/feed.xml');
    });

    it('renders save and cancel buttons', () => {
      render(<EditSourceDialog {...defaultProps} />);

      expect(screen.getByRole('button', { name: '保存する' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: '編集をキャンセル' })).toBeInTheDocument();
    });
  });

  describe('Form Submission - Success Flow', () => {
    it('submits form with changed name when Save is clicked', async () => {
      const user = userEvent.setup();
      mockMutateAsync.mockResolvedValueOnce(undefined);

      render(<EditSourceDialog {...defaultProps} />);

      const nameInput = screen.getByLabelText('ソース名');

      // Clear existing value and type new name
      await user.clear(nameInput);
      await user.type(nameInput, 'Updated Tech Blog');

      await user.click(screen.getByRole('button', { name: '保存する' }));

      await waitFor(() => {
        expect(mockMutateAsync).toHaveBeenCalledWith({
          id: 1,
          data: {
            name: 'Updated Tech Blog',
          },
        });
      });
    });

    it('submits form with changed URL when Save is clicked', async () => {
      const user = userEvent.setup();
      mockMutateAsync.mockResolvedValueOnce(undefined);

      render(<EditSourceDialog {...defaultProps} />);

      const urlInput = screen.getByLabelText('フィード URL');

      // Clear existing value and type new URL
      await user.clear(urlInput);
      await user.type(urlInput, 'https://newsite.com/feed.xml');

      await user.click(screen.getByRole('button', { name: '保存する' }));

      await waitFor(() => {
        expect(mockMutateAsync).toHaveBeenCalledWith({
          id: 1,
          data: {
            feedURL: 'https://newsite.com/feed.xml',
          },
        });
      });
    });

    it('submits form with both name and URL changed', async () => {
      const user = userEvent.setup();
      mockMutateAsync.mockResolvedValueOnce(undefined);

      render(<EditSourceDialog {...defaultProps} />);

      const nameInput = screen.getByLabelText('ソース名');
      const urlInput = screen.getByLabelText('フィード URL');

      // Change both values
      await user.clear(nameInput);
      await user.type(nameInput, 'New Name');
      await user.clear(urlInput);
      await user.type(urlInput, 'https://newurl.com/feed.xml');

      await user.click(screen.getByRole('button', { name: '保存する' }));

      await waitFor(() => {
        expect(mockMutateAsync).toHaveBeenCalledWith({
          id: 1,
          data: {
            name: 'New Name',
            feedURL: 'https://newurl.com/feed.xml',
          },
        });
      });
    });

    it('sends the default language when the language is cleared', async () => {
      const user = userEvent.setup();
      mockMutateAsync.mockResolvedValueOnce(undefined);
      render(<EditSourceDialog {...defaultProps} source={{ ...mockSource, lang: 'ja' }} />);

      const langInput = screen.getByLabelText('言語');
      expect(langInput).toHaveAccessibleDescription('空にして保存すると en(英語)になります。');
      await user.clear(langInput);
      await user.click(screen.getByRole('button', { name: '保存する' }));

      await waitFor(() => {
        expect(mockMutateAsync).toHaveBeenCalledWith({ id: 1, data: { lang: 'en' } });
      });
    });

    it('does not send the language when it was not touched', async () => {
      const user = userEvent.setup();
      mockMutateAsync.mockResolvedValueOnce(undefined);
      render(<EditSourceDialog {...defaultProps} source={{ ...mockSource, lang: 'ja' }} />);

      await user.type(screen.getByLabelText('カテゴリ'), 'x');
      await user.click(screen.getByRole('button', { name: '保存する' }));

      await waitFor(() => expect(mockMutateAsync).toHaveBeenCalledTimes(1));
      expect(mockMutateAsync.mock.calls[0]?.[0].data).not.toHaveProperty('lang');
    });

    it('calls reset after successful submission', async () => {
      const user = userEvent.setup();
      mockMutateAsync.mockResolvedValueOnce(undefined);

      render(<EditSourceDialog {...defaultProps} />);

      const nameInput = screen.getByLabelText('ソース名');
      await user.clear(nameInput);
      await user.type(nameInput, 'Updated Name');
      await user.click(screen.getByRole('button', { name: '保存する' }));

      await waitFor(() => {
        expect(mockReset).toHaveBeenCalled();
      });
    });

    it('calls onSuccess after successful submission', async () => {
      const user = userEvent.setup();
      const onSuccess = vi.fn();
      mockMutateAsync.mockResolvedValueOnce(undefined);

      render(<EditSourceDialog {...defaultProps} onSuccess={onSuccess} />);

      const nameInput = screen.getByLabelText('ソース名');
      await user.clear(nameInput);
      await user.type(nameInput, 'Updated Name');
      await user.click(screen.getByRole('button', { name: '保存する' }));

      await waitFor(() => {
        expect(onSuccess).toHaveBeenCalledTimes(1);
      });
    });

    it('calls onClose after successful submission', async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();
      mockMutateAsync.mockResolvedValueOnce(undefined);

      render(<EditSourceDialog {...defaultProps} onClose={onClose} />);

      const nameInput = screen.getByLabelText('ソース名');
      await user.clear(nameInput);
      await user.type(nameInput, 'Updated Name');
      await user.click(screen.getByRole('button', { name: '保存する' }));

      await waitFor(() => {
        expect(onClose).toHaveBeenCalledTimes(1);
      });
    });

    it('works without onSuccess callback', async () => {
      const user = userEvent.setup();
      mockMutateAsync.mockResolvedValueOnce(undefined);

      render(<EditSourceDialog isOpen={true} onClose={vi.fn()} source={mockSource} />);

      const nameInput = screen.getByLabelText('ソース名');
      await user.clear(nameInput);
      await user.type(nameInput, 'Updated Name');

      // Should not throw when onSuccess is not provided
      await expect(
        user.click(screen.getByRole('button', { name: '保存する' }))
      ).resolves.not.toThrow();
    });
  });

  describe('Validation Error Tests', () => {
    it('displays error message when name is cleared and blur is triggered', async () => {
      const user = userEvent.setup();

      render(<EditSourceDialog {...defaultProps} />);

      const nameInput = screen.getByLabelText('ソース名');

      // Clear the name field
      await user.clear(nameInput);

      // Trigger blur
      await user.tab();

      // Check that error message is displayed
      await waitFor(() => {
        expect(screen.getByText('名前を入力してください')).toBeInTheDocument();
      });
    });

    it('displays error message when URL is cleared and blur is triggered', async () => {
      const user = userEvent.setup();

      render(<EditSourceDialog {...defaultProps} />);

      const urlInput = screen.getByLabelText('フィード URL');

      // Clear the URL field
      await user.clear(urlInput);

      // Trigger blur
      await user.tab();

      // Check that error message is displayed
      await waitFor(() => {
        expect(screen.getByText('フィード URL を入力してください')).toBeInTheDocument();
      });
    });

    it('does not close dialog when validation errors exist', async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();

      render(<EditSourceDialog {...defaultProps} onClose={onClose} />);

      const nameInput = screen.getByLabelText('ソース名');

      // Clear the name to trigger validation error
      await user.clear(nameInput);

      // Try to submit
      await user.click(screen.getByRole('button', { name: '保存する' }));

      // Dialog should remain open - onClose should not be called
      await waitFor(() => {
        expect(onClose).not.toHaveBeenCalled();
      });

      // Error should be visible
      expect(screen.getByText('名前を入力してください')).toBeInTheDocument();
    });

    it('does not call API when validation errors exist', async () => {
      const user = userEvent.setup();

      render(<EditSourceDialog {...defaultProps} />);

      const nameInput = screen.getByLabelText('ソース名');

      // Clear the name to trigger validation error
      await user.clear(nameInput);

      // Try to submit
      await user.click(screen.getByRole('button', { name: '保存する' }));

      // API should not be called
      await waitFor(() => {
        expect(mockMutateAsync).not.toHaveBeenCalled();
      });
    });

    it('prevents submission when both fields have validation errors', async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();

      render(<EditSourceDialog {...defaultProps} onClose={onClose} />);

      const nameInput = screen.getByLabelText('ソース名');
      const urlInput = screen.getByLabelText('フィード URL');

      // Clear both fields
      await user.clear(nameInput);
      await user.clear(urlInput);

      // Try to submit
      await user.click(screen.getByRole('button', { name: '保存する' }));

      // Should show both errors
      await waitFor(() => {
        expect(screen.getByText('名前を入力してください')).toBeInTheDocument();
        expect(screen.getByText('フィード URL を入力してください')).toBeInTheDocument();
      });

      // Dialog should remain open
      expect(onClose).not.toHaveBeenCalled();

      // API should not be called
      expect(mockMutateAsync).not.toHaveBeenCalled();
    });
  });

  describe('API Error Tests', () => {
    it('displays error message when API returns 500 error', async () => {
      const apiError = new ApiError('internal server error', 500, undefined, true);

      vi.mocked(useUpdateSourceModule.useUpdateSource).mockReturnValue({
        updateSource: vi.fn(),
        mutateAsync: mockMutateAsync,
        isPending: false,
        error: apiError,
        reset: mockReset,
        isSuccess: false,
      });

      render(<EditSourceDialog {...defaultProps} />);

      expect(
        screen.getByText(/^サーバーで問題が発生しました。操作は完了している/)
      ).toBeInTheDocument();
    });

    it('does not close dialog when API call fails', async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();
      mockMutateAsync.mockRejectedValueOnce(new Error('Network error'));

      render(<EditSourceDialog {...defaultProps} onClose={onClose} />);

      const nameInput = screen.getByLabelText('ソース名');
      await user.clear(nameInput);
      await user.type(nameInput, 'Updated Name');
      await user.click(screen.getByRole('button', { name: '保存する' }));

      // Wait and verify onClose was not called when submission fails
      await waitFor(() => {
        expect(mockMutateAsync).toHaveBeenCalled();
      });

      // Give some time to ensure onClose is not called
      await new Promise((resolve) => setTimeout(resolve, 100));

      expect(onClose).not.toHaveBeenCalled();
    });

    it('does not call onSuccess when API call fails', async () => {
      const user = userEvent.setup();
      const onSuccess = vi.fn();
      mockMutateAsync.mockRejectedValueOnce(new Error('API Error'));

      render(<EditSourceDialog {...defaultProps} onSuccess={onSuccess} />);

      const nameInput = screen.getByLabelText('ソース名');
      await user.clear(nameInput);
      await user.type(nameInput, 'Updated Name');
      await user.click(screen.getByRole('button', { name: '保存する' }));

      await waitFor(() => {
        expect(mockMutateAsync).toHaveBeenCalled();
      });

      // Give some time to ensure onSuccess is not called
      await new Promise((resolve) => setTimeout(resolve, 100));

      expect(onSuccess).not.toHaveBeenCalled();
    });

    it('displays error in dialog after failed submission', async () => {
      const user = userEvent.setup();
      mockMutateAsync.mockRejectedValueOnce(new Error('API Error'));

      render(<EditSourceDialog {...defaultProps} />);

      const nameInput = screen.getByLabelText('ソース名');
      await user.clear(nameInput);
      await user.type(nameInput, 'Updated Name');
      await user.click(screen.getByRole('button', { name: '保存する' }));

      await waitFor(() => {
        expect(mockMutateAsync).toHaveBeenCalled();
      });

      // Re-render with error state
      vi.mocked(useUpdateSourceModule.useUpdateSource).mockReturnValue({
        updateSource: vi.fn(),
        mutateAsync: mockMutateAsync,
        isPending: false,
        error: new Error('API Error'),
        reset: mockReset,
        isSuccess: false,
      });

      const { rerender } = render(<EditSourceDialog {...defaultProps} />);
      rerender(<EditSourceDialog {...defaultProps} />);

      expect(
        screen.getByText('予期しない問題が発生しました。時間をおいて、もう一度お試しください。')
      ).toBeInTheDocument();
    });
  });

  describe('Cancel Behavior', () => {
    it('calls reset when cancel is clicked', async () => {
      const user = userEvent.setup();

      render(<EditSourceDialog {...defaultProps} />);

      await user.click(screen.getByRole('button', { name: '編集をキャンセル' }));

      expect(mockReset).toHaveBeenCalledTimes(1);
    });

    it('calls onClose when cancel is clicked', async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();

      render(<EditSourceDialog {...defaultProps} onClose={onClose} />);

      await user.click(screen.getByRole('button', { name: '編集をキャンセル' }));

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('does not call API when cancel is clicked', async () => {
      const user = userEvent.setup();

      render(<EditSourceDialog {...defaultProps} />);

      const nameInput = screen.getByLabelText('ソース名');
      await user.clear(nameInput);
      await user.type(nameInput, 'Updated Name');

      // Click cancel instead of save
      await user.click(screen.getByRole('button', { name: '編集をキャンセル' }));

      // API should not be called
      expect(mockMutateAsync).not.toHaveBeenCalled();
    });

    it('does not call onSuccess when cancel is clicked', async () => {
      const user = userEvent.setup();
      const onSuccess = vi.fn();

      render(<EditSourceDialog {...defaultProps} onSuccess={onSuccess} />);

      await user.click(screen.getByRole('button', { name: '編集をキャンセル' }));

      expect(onSuccess).not.toHaveBeenCalled();
    });
  });

  describe('Dialog Close', () => {
    it('calls reset when dialog is closed via escape key', async () => {
      const user = userEvent.setup();

      render(<EditSourceDialog {...defaultProps} />);

      await user.keyboard('{Escape}');

      await waitFor(() => {
        expect(mockReset).toHaveBeenCalled();
      });
    });

    it('calls onClose when dialog is closed via escape key', async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();

      render(<EditSourceDialog {...defaultProps} onClose={onClose} />);

      await user.keyboard('{Escape}');

      await waitFor(() => {
        expect(onClose).toHaveBeenCalled();
      });
    });

    it('does not call API when dialog is closed via escape key', async () => {
      const user = userEvent.setup();

      render(<EditSourceDialog {...defaultProps} />);

      const nameInput = screen.getByLabelText('ソース名');
      await user.clear(nameInput);
      await user.type(nameInput, 'Updated Name');

      // Close via escape key
      await user.keyboard('{Escape}');

      await waitFor(() => {
        expect(mockReset).toHaveBeenCalled();
      });

      // API should not be called
      expect(mockMutateAsync).not.toHaveBeenCalled();
    });
  });

  describe('Loading State', () => {
    it('passes isPending to form as isLoading', () => {
      vi.mocked(useUpdateSourceModule.useUpdateSource).mockReturnValue({
        updateSource: vi.fn(),
        mutateAsync: mockMutateAsync,
        isPending: true,
        error: null,
        reset: mockReset,
        isSuccess: false,
      });

      render(<EditSourceDialog {...defaultProps} />);

      // Check that submit button is disabled and shows loading state
      const submitButton = screen.getByRole('button', { name: /保存/ });
      expect(submitButton).toBeDisabled();
      expect(submitButton).toHaveTextContent('保存中…');
    });

    it('disables all inputs when isPending is true', () => {
      vi.mocked(useUpdateSourceModule.useUpdateSource).mockReturnValue({
        updateSource: vi.fn(),
        mutateAsync: mockMutateAsync,
        isPending: true,
        error: null,
        reset: mockReset,
        isSuccess: false,
      });

      render(<EditSourceDialog {...defaultProps} />);

      const nameInput = screen.getByLabelText('ソース名');
      const urlInput = screen.getByLabelText('フィード URL');
      const cancelButton = screen.getByRole('button', { name: '編集をキャンセル' });

      expect(nameInput).toBeDisabled();
      expect(urlInput).toBeDisabled();
      expect(cancelButton).toBeDisabled();
    });
  });

  describe('Source Prop Variations', () => {
    it('handles source with different active status', () => {
      const inactiveSource: Source = {
        ...mockSource,
        active: false,
      };

      render(<EditSourceDialog {...defaultProps} source={inactiveSource} />);

      const nameInput = screen.getByLabelText('ソース名') as HTMLInputElement;
      expect(nameInput.value).toBe('Tech Blog');
    });

    it('handles source with special characters in name', () => {
      const specialSource: Source = {
        ...mockSource,
        name: "Tech & Dev's Blog",
      };

      render(<EditSourceDialog {...defaultProps} source={specialSource} />);

      const nameInput = screen.getByLabelText('ソース名') as HTMLInputElement;
      expect(nameInput.value).toBe("Tech & Dev's Blog");
    });

    it('handles source with long URL', () => {
      const longUrlSource: Source = {
        ...mockSource,
        feed_url: 'https://example.com/very/long/path/to/feed.xml?param1=value1&param2=value2',
      };

      render(<EditSourceDialog {...defaultProps} source={longUrlSource} />);

      const urlInput = screen.getByLabelText('フィード URL') as HTMLInputElement;
      expect(urlInput.value).toBe(
        'https://example.com/very/long/path/to/feed.xml?param1=value1&param2=value2'
      );
    });
  });
});
