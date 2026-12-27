import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'incidents:flex incidents:h-10 incidents:w-full incidents:rounded-md incidents:border incidents:border-input incidents:bg-background incidents:px-3 incidents:py-2 incidents:text-sm incidents:ring-offset-background incidents:file:border-0 incidents:file:bg-transparent incidents:file:text-sm incidents:file:font-medium incidents:file:text-foreground incidents:placeholder:text-muted-foreground incidents:focus-visible:outline-hidden incidents:focus-visible:ring-2 incidents:focus-visible:ring-ring incidents:focus-visible:ring-offset-2 incidents:disabled:cursor-not-allowed incidents:disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export { Input };
