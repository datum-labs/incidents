import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          'incidents:flex incidents:min-h-[80px] incidents:w-full incidents:rounded-md incidents:border incidents:border-input incidents:bg-background incidents:px-3 incidents:py-2 incidents:text-sm incidents:ring-offset-background incidents:placeholder:text-muted-foreground incidents:focus-visible:outline-hidden incidents:focus-visible:ring-2 incidents:focus-visible:ring-ring incidents:focus-visible:ring-offset-2 incidents:disabled:cursor-not-allowed incidents:disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';

export { Textarea };
