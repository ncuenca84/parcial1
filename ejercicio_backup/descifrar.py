from cryptography.fernet import Fernet

# Leer clave
with open("clave.key", "rb") as archivo:
    clave = archivo.read()

cifrado = Fernet(clave)

# Leer backup cifrado
with open("backup_cifrado.dat", "rb") as archivo:
    datos_cifrados = archivo.read()

# Descifrar
datos = cifrado.decrypt(datos_cifrados)

# Restaurar archivo
with open("backup_restaurado.txt", "wb") as archivo:
    archivo.write(datos)

print("Backup restaurado correctamente")
