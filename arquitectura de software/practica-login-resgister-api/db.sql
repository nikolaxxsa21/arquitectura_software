create database miapp;
use miapp;
create table users (
id int AUTO_INCREMENT primary key,
name varchar(100),
email varchar(100) unique,
password varchar(255),
rol enum("admin", "cliente") default "cliente"
);