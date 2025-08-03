# pos_send_print.py
import socket

def send_to_printer(port, message):
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.connect(("127.0.0.1", port))
        s.sendall(message.encode("utf-8"))

# Ejemplo de envío
send_to_printer(9100, "Boleta 100\nCliente: Mostrador\nSushi x2\nSandwich x1\nTotal: $15.000")

send_to_printer(9101, "Orden Cocina Sushi - Venta 100\n- Sushi x2\n→ Esta orden depende de cocina de sandwich.")

send_to_printer(9102, "Orden Cocina Sandwich - Venta 100\n- Sandwich x1\n→ Esta orden depende de cocina de sushi.")
