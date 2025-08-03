# printer_simulation.py
import socket

def start_printer(port, printer_name):
    server = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    server.bind(("127.0.0.1", port))
    server.listen(1)
    print(f"[{printer_name}] esperando impresiones en puerto {port}...")

    while True:
        conn, addr = server.accept()
        print(f"[{printer_name}] conexión desde {addr}")
        data = conn.recv(4096).decode("utf-8")
        print(f"[{printer_name}] impresión recibida:\n{data}\n{'-'*50}")
        conn.close()

# Lanzar como procesos separados
if __name__ == "__main__":
    import multiprocessing

    printers = [
        (9100, "Caja"),
        (9101, "Cocina Sushi"),
        (9102, "Cocina Sandwich")
    ]

    processes = [
        multiprocessing.Process(target=start_printer, args=(port, name))
        for port, name in printers
    ]

    for p in processes:
        p.start()

    for p in processes:
        p.join()
