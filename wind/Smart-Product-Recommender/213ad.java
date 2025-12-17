import java.util.Scanner;
import java.util.Random;

/*
 * Virtual Lab Simulation Manager
 * --------------------------------
 * Simulates basic lab experiments and manages results
 */

class Experiment {
    private String experimentName;
    private String result;

    public Experiment(String experimentName) {
        this.experimentName = experimentName;
    }

    public void runExperiment() {
        Random random = new Random();
        int value = random.nextInt(100);

        if (value % 2 == 0) {
            result = "SUCCESS";
        } else {
            result = "FAILURE";
        }
    }

    public void displayResult() {
        System.out.println("Experiment: " + experimentName);
        System.out.println("Result    : " + result);
    }
}

// ===================================================
// Simulation Manager Module
// ===================================================
class SimulationManager {
    private Experiment experiment;

    public void startSimulation(String experimentName) {
        experiment = new Experiment(experimentName);
        experiment.runExperiment();
        experiment.displayResult();
    }
}

// ===================================================
// User Interface Module
// ===================================================
class UserInterface {
    private Scanner sc = new Scanner(System.in);
    private SimulationManager manager = new SimulationManager();

    public void showMenu() {
        int choice;

        do {
            System.out.println("\n===== Virtual Lab Simulation Manager =====");
            System.out.println("1. Run Experiment");
            System.out.println("2. Exit");
            System.out.print("Enter your choice: ");
            choice = sc.nextInt();
            sc.nextLine(); // clear buffer

            switch (choice) {
                case 1:
                    System.out.print("Enter Experiment Name: ");
                    String name = sc.nextLine();
                    manager.startSimulation(name);
                    break;

                case 2:
                    System.out.println("Exiting Virtual Lab...");
                    break;

                default:
                    System.out.println("Invalid choice!");
            }
        } while (choice != 2);
    }
}

// ===================================================
// Main Class
// ===================================================
public class VirtualLabSimulationManager {
    public static void main(String[] args) {
        UserInterface ui = new UserInterface();
        ui.showMenu();
    }
}
