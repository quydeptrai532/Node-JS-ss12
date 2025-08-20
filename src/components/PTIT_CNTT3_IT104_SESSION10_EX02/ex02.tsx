import React from 'react'

function cong(a: number, b: number): number {
    return a + b;
}
function tru(a: number, b: number): number {
    return a - b;
}
function nhan(a: number, b: number): number {
    return a * b;
}
function chia(a: number, b: number): number {
    if (b !== 0) {
        return a / b;
    }
    return NaN;
}

const a = 10;
const b = 10;

export default function Ex02() {
    return (
        <div>
            <h1>Danh sách kết quả</h1>
            <ul>
                <li>{a} + {b} = {cong(a, b)}</li>
                <li>{a} - {b} = {tru(a, b)}</li>
                <li>{a} × {b} = {nhan(a, b)}</li>
                <li>{a} ÷ {b} = {chia(a, b)}</li>
            </ul>
        </div>
    )
}
