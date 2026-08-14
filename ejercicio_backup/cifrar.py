from cryptography.fernet import Fernet

# Generar una clave de cifrado
clave = Fernet.generate_key()

# Guardar la clave
with open("clave.key", "wb") as archivo_clave:
    archivo_clave.write(clave)

# Crear objeto de cifrado
cifrado = Fernet(clave)

# Leer archivo original
with open("backup.txt", "rb") as archivo:
    datos = archivo.read()

# Cifrar información
datos_cifrados = cifrado.encrypt(datos)

# Guardar archivo cifrado
with open("backup_cifrado.dat", "wb") as archivo:
    archivo.write(datos_cifrados)

print("Backup cifrado correctamente")
