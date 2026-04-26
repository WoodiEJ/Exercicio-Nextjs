'use client'

import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table"
import { Table, TableBody, TableHeader, TableRow, TableCell, TableHead } from "@/components/ui/table"

interface DataTableProps<TData, TValue> {
    colunas: ColumnDef<TData, TValue>[]
    data: TData[]
}

export function DataTable<TData, TValue>({colunas, data}: DataTableProps<TData, TValue>) {
    const table = useReactTable({
        data, 
        columns: colunas,
        getCoreRowModel: getCoreRowModel()
    })

    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    {table.getHeaderGroups().map((tabela) => (
                        <TableRow key={tabela.id}>
                            {tabela.headers.map((header) => (
                                <TableHead key={header.id}>
                                    {flexRender(header.column.columnDef.header, header.getContext())}
                                </TableHead>
                            ))}
                        </TableRow>
                    ))}
                </TableHeader>
                <TableBody>
                    {table.getRowModel().rows.map((row) => (
                        <TableRow key={row.id}>
                            {row.getVisibleCells().map((cell) => (
                                <TableCell key={cell.id}>
                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}