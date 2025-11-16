<?php

$servidor="localhost";
$usuario="root";
$contraseña="";
$baseDatos="tienda";


$conexion = new mysqli($servidor,$usuario,$contraseña,$baseDatos);

if($conexion -> connect_error){
    die("Error en la conexion".$conexion->connect_error);

}
echo "Conexion exitosa";


$sql ="SELECT id,nombre,precio from porductos";
$resultado = $conexion -> query($sql);
if($resultado -> num_rows >0){
    while($fila = $resultado -> fetch_assoc()){
       echo "ID:".$fila["id"]. "-Nombre:".$fila["nombre"]."-Precio:$".$fila["precio"].'<br>';
    }
}else{
    echo" \n No hay productos registrados";
}
$conexion->close();
?>