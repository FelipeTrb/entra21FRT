import java.util.Scanner;

public class calculadora {

public static void main(String[] args) {
   
    Scanner entrada = new Scanner(System.in);
    
    System.out.println("Primeiro numero:");
        double numero1 = entrada.nextInt();
    
    System.out.println("Segundo numero:");
        double numero2 = entrada.nextInt();
    
        double resultado = numero1 / numero2;
    System.out.println("O resultado da divisão é: " + resultado );
    

    if (resultado > 100){
        System.out.println("O resultado é maior que 100.");
    }
    else if (resultado < 100) {
        System.out.println("O resultado é menor que 100.");
    }
}
}