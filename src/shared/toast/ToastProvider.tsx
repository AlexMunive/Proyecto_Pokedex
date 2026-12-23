import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
} from "react";
import { useQueryClient } from "@tanstack/react-query";
import { StyleSheet, Text, View } from "react-native";

interface ToastContextType {
  showToast: (message: string) => void;
}

export const ToastContext = createContext<ToastContextType | null>(null);

export const ToastProvider = ({ children }: PropsWithChildren) => {
  const queryClient = useQueryClient();
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((toastMessage: string) => {
    setMessage(toastMessage);

    if (timer.current) {
      clearTimeout(timer.current);
    }

    timer.current = setTimeout(() => {
      setMessage("");
      timer.current = null;
    }, 3500);
  }, []);

  useEffect(
    () => () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    },
    [],
  );

  useEffect(
    () =>
      queryClient.getQueryCache().subscribe((event) => {
        if (
          event.type === "updated" &&
          event.action.type === "error" &&
          !(event.query.queryKey[0] === "pokemon" && event.query.queryKey[1] === "detail")
        ) {
          showToast(
            "No se pudieron cargar los datos. Revisa tu conexión e inténtalo de nuevo.",
          );
        }
      }),
    [queryClient, showToast],
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {message !== "" ? (
        <View pointerEvents="none" style={styles.container}>
          <Text style={styles.message}>{message}</Text>
        </View>
      ) : null}
    </ToastContext.Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 55,
    left: 20,
    right: 20,
    backgroundColor: "#DC2626",
    padding: 16,
    borderRadius: 10,
    elevation: 5,
    zIndex: 999,
  },
  message: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "500",
  },
});
