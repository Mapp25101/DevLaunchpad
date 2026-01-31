#!/usr/bin/env python3
"""
{{ projectName }} - Python skript
Generováno pomocí muj-starter
"""

import sys
import logging
from datetime import datetime

# Konfigurace loggeru
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.StreamHandler(sys.stdout)
    ]
)

logger = logging.getLogger(__name__)


def main():
    """Hlavní funkce programu."""
    logger.info("🚀 Spouštím {{ projectName }}...")
    
    # Ukázkový kód
    message = create_greeting("světe")
    print(f"\n{message}\n")
    
    # Demonstrace dalších funkcí
    numbers = [1, 2, 3, 4, 5]
    result = calculate_sum(numbers)
    print(f"Součet čísel {numbers} = {result}")
    
    # Informace o prostředí
    print_system_info()
    
    logger.info("✅ Program dokončen.")


def create_greeting(name: str) -> str:
    """
    Vytvoří pozdrav pro zadané jméno.
    
    Args:
        name: Jméno pro pozdrav
        
    Returns:
        Formátovaný pozdrav
    """
    current_hour = datetime.now().hour
    
    if current_hour < 12:
        greeting = "Dobré ráno"
    elif current_hour < 18:
        greeting = "Dobré odpoledne"
    else:
        greeting = "Dobrý večer"
    
    return f"👋 {greeting}, {name}!"


def calculate_sum(numbers: list[int]) -> int:
    """
    Vypočítá součet seznamu čísel.
    
    Args:
        numbers: Seznam čísel k sečtení
        
    Returns:
        Součet všech čísel
    """
    return sum(numbers)


def print_system_info():
    """Vypíše informace o systému."""
    print("\n📊 Informace o prostředí:")
    print(f"   Python verze: {sys.version}")
    print(f"   Platforma: {sys.platform}")
    print(f"   Aktuální čas: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        logger.info("\n⚠️  Program přerušen uživatelem.")
        sys.exit(0)
    except Exception as e:
        logger.error(f"❌ Nastala chyba: {e}")
        sys.exit(1)
