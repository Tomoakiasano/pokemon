import { NextResponse } from 'next/server';

let todos: { id: number; title: string; done: boolean }[] = [
  { id: 1, title: 'ピカチュウを捕まえる', done: false },
  { id: 2, title: 'フシギダネを育てる', done: true },
]

export async function GET() {
  return NextResponse.json(todos);
}

export async function POST(req: Request) {
  const body = await req.json();
  const newTodo = { id: Date.now(), title: body.title, done: false };
  todos.push(newTodo);
  return NextResponse.json(newTodo, { status: 201 });
}