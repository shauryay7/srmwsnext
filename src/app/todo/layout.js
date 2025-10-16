export const metadata = {
    title: "Todo List-Day 2",
    description: "A simple todo list",
};
export default function TodoLayout({ children }) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
                {children}
            </main>
        </div>
    );
}
