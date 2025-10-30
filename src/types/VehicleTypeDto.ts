export interface VehicleTypeReadDto {
    // Debe coincidir con 'id' y 'name' que envías desde el backend (Spring Boot DTO)
    id: number; 
    name: string; 
}
export interface VehicleTypeDto {
    currentName: string;
    newName: string;
}