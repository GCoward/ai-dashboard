import { fireEvent, render, screen } from '@testing-library/react';
import { FileUpload } from './FileUpload';

describe('FileUpload', () => {
  it('renders the upload dropzone with accessible label', () => {
    const handleFiles = jest.fn();
    render(<FileUpload onFilesChange={handleFiles} />);

    const dropzone = screen.getByRole('button', { name: /file upload dropzone/i });
    expect(dropzone).toBeInTheDocument();
    expect(screen.getByText(/drag & drop files here/i)).toBeInTheDocument();
  });

  it('calls onFilesChange when a file is selected via input', () => {
    const handleFiles = jest.fn();
    const { container } = render(<FileUpload onFilesChange={handleFiles} />);

    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(['hello'], 'test.txt', { type: 'text/plain' });

    fireEvent.change(input, { target: { files: [file] } });

    expect(handleFiles).toHaveBeenCalledWith([file]);
  });
});
