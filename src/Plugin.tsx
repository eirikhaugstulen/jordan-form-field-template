import React from 'react'
import { IFormFieldPluginProps } from './types'
import { PluginContent } from './PluginContent'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

export default function Plugin({ ...props }: IFormFieldPluginProps) {

    return (
        <QueryClientProvider client={queryClient}>
            <PluginContent
                {...props}
            />
        </QueryClientProvider>
    )
}