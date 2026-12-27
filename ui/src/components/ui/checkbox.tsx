import * as React from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(
      'incidents:peer incidents:h-4 incidents:w-4 incidents:shrink-0 incidents:rounded-sm incidents:border incidents:border-primary incidents:ring-offset-background incidents:focus-visible:outline-hidden incidents:focus-visible:ring-2 incidents:focus-visible:ring-ring incidents:focus-visible:ring-offset-2 incidents:disabled:cursor-not-allowed incidents:disabled:opacity-50 incidents:data-[state=checked]:bg-primary incidents:data-[state=checked]:text-primary-foreground',
      className
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator
      className={cn('incidents:flex incidents:items-center incidents:justify-center incidents:text-current')}
    >
      <Check className="incidents:h-4 incidents:w-4" />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
));
Checkbox.displayName = CheckboxPrimitive.Root.displayName;

export { Checkbox };
