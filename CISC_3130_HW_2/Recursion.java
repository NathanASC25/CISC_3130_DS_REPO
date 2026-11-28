class Recursion {

  public static void main(String[] args) {

    // printStars(5);
    
    int[] arr = {1, 2, 3, 4, 5, 6};

    printElements(arr);

  }

  static void printStars(int num) {

    if (num > 1) {

      printStars(num - 1);

    }

    for (int i = 0; i < num; i += 1) {

      System.out.print("*");

    }

    System.out.println();

  }

  static void printElements(int[] arr) {

    if (arr.length > 1) {

      int new_length = arr.length / 2;

      int[] new_arr = new int[new_length];

      for (int i = 0; i < new_length; i += 1) {

        new_arr[i] = arr[i];

      }

      //System.out.println(new_arr.length);

      printElements(new_arr);

    }

    for (int num : arr) {

      System.out.print(num);

    }

    System.out.println();

  }

  static void sortNums(int[] arr) {

    int[] arr1 = new int[arr.length / 2]; int[] arr2 = new int[arr.length / 2];

    if (arr.length > 2) {

      if (arr.length % 2 == 0) {

        arr1 = new int[arr.length / 2];

        arr2 = new int[arr.length / 2];

        int iterator = 0;

        for (int i = 0; i < arr.length / 2; i += 1) {

          arr1[i] = arr[iterator];

          iterator += 1;

        }

        for (int i = 0; i < arr.length / 2; i += 1) {

          arr2[i] = arr[iterator];

          iterator += 1;

        }

      }

      else {

        arr1 = new int[(arr.length / 2) + 1];

        arr2 = new int[arr.length / 2];

        int iterator = 0;

        for (int i = 0; i < (arr.length / 2) + 1; i += 1) {

          arr1[i] = arr[iterator];

          iterator += 1;

        }

        for (int i = 0; i < arr.length / 2; i += 1) {

          arr[2] = arr[iterator];

        }

      }

      sortNums(arr1);

      sortNums(arr2);

    }

    if (arr1.length > 1 && arr1[1] < arr1[0]) {

      int temp = arr1[0];

      arr1[0] = arr1[1];

      arr1[1] = temp;

    }

    if (arr2.length > 1 && arr2[1] < arr2[0]) {

      int temp = arr2[0];

      arr2[0] = arr2[1];

      arr2[1] = temp;

    }

    int[] new_arr = new int[arr.length];

    int iterator = 0;

    int new_arr_iterator = 0;

    while (iterator < arr.length / 2) {

      if (arr1[iterator] > arr2[iterator]) {

        new_arr[new_arr_iterator] = arr2[iterator];

        new_arr[new_arr_iterator + 1] = arr1[iterator];

      }

      else {

        new_arr[new_arr_iterator] = arr1[iterator];

        new_arr[new_arr_iterator + 1] = arr2[iterator];

      }

      iterator += 1;

      new_arr_iterator += 2;

    }

    if (arr.length % 2 != 0) {

      if (new_arr[new_arr.length - 2] > arr1[arr1.length - 1]) {

        int temp = new_arr[new_arr.length - 2];

        new_arr[new_arr.length - 2] = arr1[arr1.length - 1];

        new_arr[new_arr.length - 1] = temp;

      }

    }

    System.out.print(Arrays.toString(new_arr));

  }

}
