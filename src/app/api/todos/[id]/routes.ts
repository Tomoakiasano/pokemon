import { NextResponse } from 'next/server';

let todos: { id: number; title: string; done: boolean }[] = [
  { id: 1, title: 'ピカチュウを捕まえる', done: false },
  { id: 2, title: 'フシギダネを育てる', done: true },
]

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  const body = await req.json();
  todos = todos.map((todo) => (todo.id === id ? { ...todo, ...body } : todo));
  return NextResponse.json({ success: true });
}

export async function DELIETE(_: Request, { params }: { params: { id: string} }) {
  const id = Number(params.id);
  todos = todos.filter((todo) => todo.id != id);
  return NextResponse.json({ success: true })
}