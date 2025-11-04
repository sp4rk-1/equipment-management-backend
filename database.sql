create database if not exists equipment_management;
use equipment_management;

create table EquipmentType (
	equipmentTypeId int not null auto_increment,
	equipmentDescription varchar(50),
	primary key(equipmentTypeId)
);

create table Degree (
	degreeId int not null auto_increment,
	degreeName varchar(50),
	degreeDescription varchar(60),
	primary key(degreeId)
);

create table Equipment (
	equipmentId int not null auto_increment,
	equipmentName varchar(50),
	equipmentTypeId int not null,
	primary key(equipmentId),
	constraint EEquipmentType
    foreign key(equipmentTypeId)
    references EquipmentType(equipmentTypeId)
    on delete restrict
    on update restrict
);

create table User (
	userId int not null auto_increment,
	userKey varchar(50),
	userPaternalSurname varchar(25),
	userMaternalSurname varchar(25),
	userName varchar(25),
	degreeId int not null,
	unique(userKey),
	primary key(userId),
	constraint UDegree
		foreign key(degreeId)
		references Degree(degreeId)
		on delete restrict
		on update restrict
);

create table Event (
	eventId int not null auto_increment,
	userId int not null,
	equipmentId int not null,
	eventLoanDate datetime default current_timestamp,
	eventReturnDate datetime default current_timestamp,
	primary key(eventId),
	constraint EUser
		foreign key(userId)
		references User(UserId)
		on delete restrict
		on update restrict,
	constraint EEquipment
		foreign key(equipmentId)
		references Equipment(equipmentId)
		on delete restrict
		on update restrict

);

insert into EquipmentType values (null, "Computadora"), (null, "Mesa"), (null, "Otro"); 
insert into Degree values (null, "Ingeniería Electrónica", ""), (null, "Ingeniería en Computación", ""), (null, "Ingeniería Mecánica", ""), (null, "Ingeniería Física", ""), (null, "Ingeniería Industrial", ""), (null, "Ingeniería Eléctrica", ""), (null, "Otro", "");
insert into Equipment values (null, "CPU 1", 1), (null, "CPU 2", 1), (null, "CPU 3", 1), (null, "CPU 4", 1), (null, "CPU 5", 1), (null, "CPU 6", 1), (null, "CPU 7", 1), (null, "CPU 8", 1), (null, "CPU 9", 1), (null, "CPU 10", 1), (null, "Mesa de medición", 2), (null, "Mesa para laptop", 2);