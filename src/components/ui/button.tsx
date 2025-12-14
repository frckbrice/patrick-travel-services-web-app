import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all cursor-pointer disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          'bg-[#a50051] dark:bg-primary text-white dark:text-primary-foreground hover:bg-[#8b0043] dark:hover:bg-primary/90 shadow-md shadow-[#91008e]/20 dark:shadow-primary/20',
        destructive:
          'bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
        outline:
          'border border-[#4346db] dark:border-input bg-white dark:bg-input/30 shadow-xs hover:bg-[#91008e]/5 dark:hover:bg-input/50 hover:text-[#a50051] dark:hover:text-foreground hover:border-[#a50051] dark:hover:border-input',
        secondary:
          'bg-[#91008e]/10 dark:bg-secondary text-[#a50051] dark:text-secondary-foreground hover:bg-[#91008e]/20 dark:hover:bg-secondary/80 border border-[#91008e]/30 dark:border-border',
        ghost:
          'hover:bg-[#91008e]/10 dark:hover:bg-accent hover:text-[#a50051] dark:hover:text-accent-foreground',
        link: 'text-[#a50051] dark:text-primary underline-offset-4 hover:text-[#8b0043] dark:hover:text-primary/90 hover:underline',
      },
      size: {
        default: 'h-9 px-4 py-2 has-[>svg]:px-3',
        sm: 'h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
        lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
        icon: 'size-9',
        'icon-sm': 'size-8',
        'icon-lg': 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
