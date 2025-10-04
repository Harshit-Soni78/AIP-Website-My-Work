// loading.tsx
'use client';

import React from 'react';
import { CircularProgress } from '@mui/material';
import { Skeleton } from "@/components/ui/skeleton"; // ShadCN component
import clsx from 'clsx';

const Loading = () => {
  return (
    <div className={clsx(
      "flex items-center justify-center min-h-screen bg-background", // Use theme background
      // "backdrop-blur-md backdrop-saturate-150 bg-white/5", // Glass effect might be too much for a loading screen, can be added if desired
      "text-foreground px-6 py-10" // Use theme foreground for text
    )}>
      <div className="text-center space-y-6">
        <div className="relative mx-auto w-24 h-24">
          <div className="absolute inset-0 rounded-full blur-xl bg-primary/20 animate-pulse" /> {/* Use primary color with opacity for pulse */}
          <div className="relative z-10 flex items-center justify-center rounded-full bg-accent/30 backdrop-blur-md shadow-inner w-full h-full"> {/* Use accent color with opacity for spinner bg */}
            <CircularProgress color="inherit" thickness={4} />
          </div>
        </div>
        <div className="space-y-2">
          {/* Skeleton already uses bg-accent by default from its own definition */}
          <Skeleton className="h-4 w-48 rounded-lg" />
          <Skeleton className="h-4 w-32 rounded-lg" />
        </div>
        <p className="text-sm text-muted-foreground">Hold on while we load your experience…</p> {/* Use muted foreground for less prominent text */}
      </div>
    </div>
  );
};

export default Loading;
