import random
import time


# ============================================================
# 1️⃣ USER INTERFACE MODULE
# ============================================================
class UserInterface:
    def __init__(self):
        print("User Interface Initialized")

    def display_menu(self):
        print("\n=== Virtual Lab Simulation ===")
        print("1. Run Simulation")
        print("2. View Results")
        print("3. Exit")

    def get_user_choice(self):
        choice = input("Enter your choice: ")
        return choice

    def show_message(self, message):
        print(f"[INFO] {message}")


# ============================================================
# 2️⃣ SIMULATION ENGINE MODULE
# ============================================================
class SimulationEngine:
    def __init__(self):
        self.running = False

    def start_simulation(self, sim_object):
        self.running = True
        print(f"\nStarting simulation: {sim_object.name}")
        for step in range(1, 6):
            time.sleep(0.5)  # simulate processing
            result = random.uniform(0, 100)
            print(f"Step {step}: Simulation value = {result:.2f}")
            sim_object.add_data(result)
        self.running = False
        print("Simulation complete.\n")

    def stop_simulation(self):
        self.running = False
        print("Simulation stopped manually.")


# ============================================================
# 3️⃣ SIMULATION CLASSES MODULE
# ============================================================
class Simulation:
    def __init__(self, name):
        self.name = name
        self.data = []

    def add_data(self, value):
        self.data.append(value)

    def get_results(self):
        if not self.data:
            return "No results yet."
        avg = sum(self.data) / len(self.data)
        return f"Average simulation result: {avg:.2f}"


# ============================================================
# 4️⃣ SIMULATION MANAGER MODULE
# ============================================================
class SimulationManager:
    def __init__(self):
        self.engine = SimulationEngine()
        self.current_sim = None

    def create_simulation(self, name):
        self.current_sim = Simulation(name)
        print(f"Simulation '{name}' created.")

    def run_simulation(self):
        if self.current_sim:
            self.engine.start_simulation(self.current_sim)
        else:
            print("No simulation loaded.")

    def show_results(self):
        if self.current_sim:
            print(self.current_sim.get_results())
        else:
            print("No simulation results available.")


# ============================================================
# 5️⃣ MAIN APPLICATION LAUNCHER
# ============================================================
def main():
    ui = UserInterface()
    manager = SimulationManager()

    while True:
        ui.display_menu()
        choice = ui.get_user_choice()

        if choice == "1":
            sim_name = input("Enter simulation name: ")
            manager.create_simulation(sim_name)
            manager.run_simulation()
        elif choice == "2":
            manager.show_results()
        elif choice == "3":
            ui.show_message("Exiting Virtual Lab. Goodbye!")
            break
        else:
            ui.show_message("Invalid choice, please try again.")


# ============================================================
# RUN APPLICATION
# ============================================================
if __name__ == "__main__":
    main()