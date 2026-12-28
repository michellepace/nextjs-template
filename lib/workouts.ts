import { isWorkoutType, type WorkoutType } from "@/lib/workout-types";

export interface VideoDetails {
  id: string;
  title: string;
  channel: string;
  description: string;
  durationSeconds: number;
}

export type Workout = VideoDetails & {
  type: WorkoutType;
  addedOn: string;
  inLibrary: boolean;
};

export interface Session {
  id: string;
  workoutId: string;
  date: string;
  done: boolean;
}

export interface WorkoutData {
  workouts: Workout[];
  sessions: Session[];
  weeklyGoalMinutes: number;
}

export interface PlannedWorkout {
  session: Session;
  workout: Workout;
}

export function plannedWorkouts(data: WorkoutData): PlannedWorkout[] {
  const byId = new Map(data.workouts.map((workout) => [workout.id, workout]));
  return data.sessions.flatMap((session) => {
    const workout = byId.get(session.workoutId);
    return workout ? [{ session, workout }] : [];
  });
}

export function libraryWorkouts(data: WorkoutData): Workout[] {
  return data.workouts.filter((workout) => workout.inLibrary);
}

export function addToLibrary(data: WorkoutData, workout: Workout): WorkoutData {
  return {
    ...data,
    workouts: [
      { ...workout, inLibrary: true },
      ...data.workouts.filter((existing) => existing.id !== workout.id),
    ],
  };
}

export function changeType(
  data: WorkoutData,
  workoutId: string,
  type: WorkoutType,
): WorkoutData {
  return {
    ...data,
    workouts: data.workouts.map((workout) =>
      workout.id === workoutId ? { ...workout, type } : workout,
    ),
  };
}

export function removeFromLibrary(
  data: WorkoutData,
  workoutId: string,
): WorkoutData {
  return {
    ...data,
    workouts: data.workouts.map((workout) =>
      workout.id === workoutId ? { ...workout, inLibrary: false } : workout,
    ),
    sessions: data.sessions.filter(
      (session) => session.workoutId !== workoutId || session.done,
    ),
  };
}

export function addSessions(
  data: WorkoutData,
  sessions: Session[],
): WorkoutData {
  return { ...data, sessions: [...data.sessions, ...sessions] };
}

export function insertSession(
  data: WorkoutData,
  session: Session,
  index: number,
): WorkoutData {
  return { ...data, sessions: data.sessions.toSpliced(index, 0, session) };
}

export function removeSession(
  data: WorkoutData,
  sessionId: string,
): WorkoutData {
  return {
    ...data,
    sessions: data.sessions.filter((session) => session.id !== sessionId),
  };
}

export function setSessionDone(
  data: WorkoutData,
  sessionId: string,
  done: boolean,
): WorkoutData {
  return {
    ...data,
    sessions: data.sessions.map((session) =>
      session.id === sessionId ? { ...session, done } : session,
    ),
  };
}

export function moveSession(
  data: WorkoutData,
  sessionId: string,
  date: string,
): WorkoutData {
  const session = data.sessions.find(({ id }) => id === sessionId);
  if (!session || session.date === date) return data;
  return addSessions(removeSession(data, sessionId), [{ ...session, date }]);
}

export function sessionIdsByDay(
  data: WorkoutData,
  days: string[],
): Record<string, string[]> {
  return Object.fromEntries(
    days.map((day) => [
      day,
      data.sessions.filter(({ date }) => date === day).map(({ id }) => id),
    ]),
  );
}

export function arrangeSessions(
  data: WorkoutData,
  idsByDay: Record<string, string[]>,
): WorkoutData {
  const byId = new Map(data.sessions.map((session) => [session.id, session]));
  const arranged = Object.entries(idsByDay).flatMap(([date, ids]) =>
    ids.flatMap((id) => {
      const session = byId.get(id);
      return session ? [{ ...session, date }] : [];
    }),
  );
  const arrangedIds = new Set(arranged.map(({ id }) => id));
  return {
    ...data,
    sessions: [
      ...data.sessions.filter(({ id }) => !arrangedIds.has(id)),
      ...arranged,
    ],
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isWorkout(value: unknown): value is Workout {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    typeof value.channel === "string" &&
    typeof value.description === "string" &&
    typeof value.durationSeconds === "number" &&
    typeof value.addedOn === "string" &&
    typeof value.inLibrary === "boolean" &&
    isWorkoutType(value.type)
  );
}

function isSession(value: unknown): value is Session {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.workoutId === "string" &&
    typeof value.date === "string" &&
    typeof value.done === "boolean"
  );
}

export function isWorkoutData(value: unknown): value is WorkoutData {
  return (
    isRecord(value) &&
    typeof value.weeklyGoalMinutes === "number" &&
    Array.isArray(value.workouts) &&
    value.workouts.every(isWorkout) &&
    Array.isArray(value.sessions) &&
    value.sessions.every(isSession)
  );
}
