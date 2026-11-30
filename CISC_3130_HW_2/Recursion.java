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

  // Merge sort requires two methods to keep array references because of recursion (potential memory reference issues, especially when implementing recursion on arrays in one function and attempting operations)

  static void mergeSort(int[] arr, int left, int right) {

    if (arr == null || arr.length <= 1) {

      return;

    }

    if (left < right) {

      int middle = left + (right - left) / 2;

      mergeSort(arr, left, middle);

      mergeSort(arr, middle + 1, right);

      merge(arr, left, middle, right);

    }

  }

  static void merge(int[] arr, int left, int middle, int right) {

    int size_of_left_array = middle - left + 1;

    int size_of_right_array = right - middle;

    int[] left_array = new int[size_of_left_array];

    int[] right_array = new int[size_of_right_array];

    for (int index = 0; index < size_of_left_array; index += 1) {

      left_array[index] = arr[left + index];

    }

    // Adjust element index target for right array to distinguish from left array indexes

    for (int index = 0; index < size_of_right_array; index += 1) {

      right_array[index] = arr[middle + index + 1];

    }

    int index_of_left_array = 0;

    int index_of_right_array = 0;
 
    int index_of_merged_array = left;

    while (index_of_left_array < size_of_left_array && index_of_right_array < size_of_right_array) {

      if (left_array[index_of_left_array] <= right_array[index_of_right_array]) {

        arr[index_of_merged_array] = left_array[index_of_left_array];

        index_of_left_array += 1;

      }

      else {

        arr[index_of_merged_array] = right_array[index_of_right_array];

        index_of_right_array += 1;

      }

      index_of_merged_array += 1;

    }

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
