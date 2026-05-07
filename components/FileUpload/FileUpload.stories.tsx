import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FileUpload } from './FileUpload';

const meta: Meta<typeof FileUpload> = {
  title: 'Components/FileUpload',
  component: FileUpload,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof FileUpload>;

export const Default: Story = {
  args: {
    accept: 'image/*,application/pdf',
    onFilesChange: (files) => {
      console.log('Uploaded files', files);
    },
  },
};
