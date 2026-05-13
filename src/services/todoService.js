import {
    collection,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    onSnapshot,
    query,
    orderBy,
    serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase";

const tasksRef = collection(db, "tasks");

export const listenToTasks = (onData, onError) => {
    const q = query(tasksRef, orderBy("createdAt", "desc"));

    return onSnapshot(
        q,
        (snapshot) => {
            const tasks = snapshot.docs.map((item) => ({
                id: item.id,
                ...item.data(),
            }));

            onData(tasks);
        },
        onError
    );
};

export const addTask = async (title) => {
    return await addDoc(tasksRef, {
        title,
        completed: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    });
};

export const editTask = async (id, newTitle) => {
    const taskDoc = doc(db, "tasks", id);

    return await updateDoc(taskDoc, {
        title: newTitle,
        updatedAt: serverTimestamp(),
    });
};

export const toggleTaskStatus = async (id, completed) => {
    const taskDoc = doc(db, "tasks", id);

    return await updateDoc(taskDoc, {
        completed,
        updatedAt: serverTimestamp(),
    });
};

export const removeTask = async (id) => {
    const taskDoc = doc(db, "tasks", id);

    return await deleteDoc(taskDoc);
};