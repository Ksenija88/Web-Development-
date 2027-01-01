import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "./firebase";

export default function Admin() {
  const [messages, setMessages] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const contacts = query(
      collection(db, "contacts"),
      orderBy("createdAt", "desc"),
    );
    getDocs(contacts)
      .then((snapshot) => {
        if (active)
          setMessages(
            snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id })),
          );
      })
      .catch(() => {
        if (active) setFailed(true);
      });

    return () => {
      active = false;
    };
  }, []);

  if (failed)
    return (
      <div className="p-6" role="alert">
        Could not load messages.
      </div>
    );
  if (!messages)
    return (
      <div className="p-6" role="status">
        Loading messages…
      </div>
    );

  return (
    <div className="p-6 text-white max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold">Contact Responses</h1>

      <div className="mt-6 space-y-4">
        {messages.length === 0 ? (
          <div className="text-slate-300">No messages yet.</div>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className="border border-white/10 bg-white/5 rounded-xl p-4"
            >
              <div className="text-slate-100 font-medium">{m.name}</div>
              <div className="text-slate-300 text-sm">{m.email}</div>
              <div className="mt-3 text-slate-200">{m.message}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
